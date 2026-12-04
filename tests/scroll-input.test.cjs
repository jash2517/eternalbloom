const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const ts = require('typescript');

class EventSurface {
  listeners = new Map();

  addEventListener(type, callback) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type).add(callback);
  }

  removeEventListener(type, callback) {
    this.listeners.get(type)?.delete(callback);
  }

  dispatch(type, event = {}) {
    for (const callback of this.listeners.get(type) || []) callback(event);
  }

  get listenerCount() {
    return [...this.listeners.values()].reduce((sum, callbacks) => sum + callbacks.size, 0);
  }
}

class ElementStub {
  constructor({ native = false, height = 100, contentHeight = 100, overflowY = 'visible' } = {}) {
    this.native = native;
    this.clientHeight = height;
    this.scrollHeight = contentHeight;
    this.overflowY = overflowY;
  }

  matches() {
    return this.native;
  }
}

function loadModule(relativePath, globals = {}, dependencies = {}) {
  const filename = path.join(__dirname, '..', relativePath);
  const { outputText } = ts.transpileModule(readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
    fileName: filename,
  });
  const exports = {};
  vm.runInNewContext(outputText, {
    exports,
    require: (name) => {
      assert.ok(name in dependencies, `Unexpected dependency: ${name}`);
      return dependencies[name];
    },
    ...globals,
  }, { filename });
  return exports;
}

function createInputHarness() {
  const document = { body: new ElementStub(), documentElement: new ElementStub() };
  const { createWheelInterceptor } = loadModule('components/site/scroll-input.ts', {
    document,
    HTMLElement: ElementStub,
    getComputedStyle: (node) => ({ overflowY: node.overflowY }),
  });
  const motion = {
    animatedScroll: 300,
    actualScroll: 300,
    targetScroll: 900,
    velocity: 12,
    resets: 0,
    reset() {
      this.resets += 1;
      this.animatedScroll = this.targetScroll = this.actualScroll;
      this.velocity = 0;
    },
  };
  const intercept = createWheelInterceptor(() => motion);
  const wheel = (overrides = {}, nodes = []) => ({
    deltaX: 0,
    deltaY: -36,
    event: {
      type: 'wheel',
      cancelable: true,
      defaultPrevented: false,
      ctrlKey: false,
      metaKey: false,
      shiftKey: false,
      composedPath: () => [...nodes, document.body, document.documentElement],
      ...overrides,
    },
  });
  return { intercept, motion, wheel, createWheelInterceptor };
}

test('opposing input replaces old momentum and retains the full incoming wheel delta', () => {
  const { intercept, motion, wheel } = createInputHarness();
  const input = wheel();
  assert.equal(intercept(input), true);
  // Lenis consumes this delta only after the virtualScroll hook returns.
  motion.targetScroll += input.deltaY;
  assert.equal(motion.targetScroll, 264);
  assert.equal(input.deltaY, -36);
  assert.equal(motion.resets, 1);
});

test('direction can reverse before the first animation frame and with sub-pixel input', () => {
  const { intercept, motion, wheel } = createInputHarness();
  motion.velocity = 0;
  const input = { ...wheel(), deltaY: -0.25 };
  assert.equal(intercept(input), true);
  assert.equal(motion.targetScroll + input.deltaY, 299.75);
  assert.equal(motion.resets, 1);
});

test('same-direction input keeps accumulated momentum', () => {
  const { intercept, motion, wheel } = createInputHarness();
  assert.equal(intercept({ ...wheel(), deltaY: 36 }), true);
  assert.equal(motion.targetScroll, 900);
  assert.equal(motion.resets, 0);
});

test('zoom, horizontal gestures, touch, and already-handled input stay native', () => {
  for (const overrides of [
    { ctrlKey: true },
    { metaKey: true },
    { shiftKey: true },
    { type: 'touchmove' },
    { cancelable: false },
    { defaultPrevented: true },
  ]) {
    const { intercept, motion, wheel } = createInputHarness();
    assert.equal(intercept(wheel(overrides)), false);
    assert.equal(motion.targetScroll, motion.actualScroll);
  }

  const { intercept, wheel } = createInputHarness();
  assert.equal(intercept({ ...wheel(), deltaX: 70, deltaY: 20 }), false);
  assert.equal(intercept({ ...wheel(), deltaY: 0 }), false);
});

test('form fields, opt-out regions, and overflowing drawers retain native input at boundaries', () => {
  const { intercept, motion, wheel } = createInputHarness();
  assert.equal(intercept(wheel({}, [new ElementStub({ native: true })])), false);
  assert.equal(intercept(wheel({}, [new ElementStub({
    contentHeight: 900,
    overflowY: 'auto',
  })])), false);
  assert.equal(motion.targetScroll, motion.actualScroll);
});

test('desktop scrolling is removed and recreated as accessibility and pointer preferences change', () => {
  const reducedMotion = Object.assign(new EventSurface(), { matches: true });
  const coarsePointer = Object.assign(new EventSurface(), { matches: false });
  const window = Object.assign(new EventSurface(), {
    matchMedia: (query) => query.includes('reduced-motion') ? reducedMotion : coarsePointer,
  });
  const document = new EventSurface();
  const instances = [];
  let dispose;
  class LenisStub {
    resets = 0;
    destroyed = false;
    constructor(options) {
      this.options = options;
      instances.push(this);
    }
    reset() { this.resets += 1; }
    destroy() { this.destroyed = true; }
  }
  class AnchorStub {
    hasAttribute(name) { return name === 'href'; }
  }
  const { SmoothScroll } = loadModule('components/site/smooth-scroll.tsx', {
    window,
    document,
    HTMLAnchorElement: AnchorStub,
  }, {
    react: { useEffect: (effect) => { dispose = effect(); } },
    lenis: LenisStub,
    './scroll-input': { createWheelInterceptor: () => () => true },
  });

  SmoothScroll();
  assert.equal(instances.length, 0);
  assert.equal(window.listenerCount, 0);
  reducedMotion.matches = false;
  reducedMotion.dispatch('change');
  assert.equal(instances.length, 1);
  assert.equal(instances[0].options.lerp, 0.09);
  assert.equal(instances[0].options.syncTouch, false);

  window.dispatch('keydown', { key: 'PageDown' });
  window.dispatch('click', { composedPath: () => [new AnchorStub()] });
  window.dispatch('focusin');
  window.dispatch('popstate');
  assert.equal(instances[0].resets, 4);

  coarsePointer.matches = true;
  coarsePointer.dispatch('change');
  assert.equal(instances[0].destroyed, true);
  assert.equal(window.listenerCount, 0);
  assert.equal(document.listenerCount, 0);

  coarsePointer.matches = false;
  coarsePointer.dispatch('change');
  assert.equal(instances.length, 2);
  dispose();
  assert.equal(instances[1].destroyed, true);
  assert.equal(window.listenerCount, 0);
  assert.equal(reducedMotion.listenerCount + coarsePointer.listenerCount, 0);
});
