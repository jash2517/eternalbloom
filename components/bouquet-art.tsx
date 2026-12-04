'use client';

import { useEffect, useMemo, useRef, type CSSProperties } from 'react';
import Image from 'next/image';
import type { Flower } from '@/lib/botanical';
import {
  BOUQUET_SCENE,
  DEPTH_STYLES,
  PAPER_FRONT_CLIP,
  buildBouquetScene,
  wrappingFilter,
} from '@/lib/bouquet-scene';
import { BotanicalFlower } from './botanical-flower';
import './bouquet-art.css';

type BouquetArtProps = {
  counts: Record<string, number>;
  wrapping: string;
  seed?: number;
  greenerySeed?: number;
  inspect?: (flower: Flower) => void;
  revealed?: boolean;
  className?: string;
};

export function BouquetArt({
  counts,
  wrapping,
  seed = 42,
  greenerySeed = 17,
  inspect,
  revealed = false,
  className = '',
}: BouquetArtProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const depthRef = useRef<HTMLDivElement>(null);
  const stems = useMemo(
    () => buildBouquetScene(counts, seed, greenerySeed),
    [counts, seed, greenerySeed],
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const resize = () => {
      const scale = Math.min(stage.clientWidth / BOUQUET_SCENE.width, stage.clientHeight / BOUQUET_SCENE.height);
      stage.style.setProperty('--bouquet-scale', String(scale));
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const depth = depthRef.current;
    if (!stage || !depth || !revealed) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    let frame = 0;
    let lastTime = 0;
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;

    const paint = (time: number) => {
      const delta = lastTime ? Math.min(time - lastTime, 50) : 16.67;
      lastTime = time;
      const ease = 1 - Math.pow(0.86, delta / 16.67);
      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;
      depth.style.transform = `rotateX(${currentX.toFixed(3)}deg) rotateY(${currentY.toFixed(3)}deg)`;
      if (Math.abs(targetX - currentX) + Math.abs(targetY - currentY) > 0.005) {
        frame = requestAnimationFrame(paint);
      } else {
        frame = 0;
        lastTime = 0;
        depth.style.willChange = '';
      }
    };
    const animate = () => {
      if (!frame) {
        depth.style.willChange = 'transform';
        frame = requestAnimationFrame(paint);
      }
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const bounds = stage.getBoundingClientRect();
      targetY = Math.max(-3.5, Math.min(3.5, ((event.clientX - bounds.left) / bounds.width - 0.5) * 7));
      targetX = Math.max(-3.5, Math.min(3.5, -((event.clientY - bounds.top) / bounds.height - 0.5) * 7));
      animate();
    };
    const leave = () => {
      targetX = 0;
      targetY = 0;
      animate();
    };
    const updateListeners = () => {
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      currentX = currentY = targetX = targetY = 0;
      depth.style.transform = '';
      depth.style.willChange = '';
      if (finePointer.matches && !reducedMotion.matches) {
        stage.addEventListener('pointermove', move, { passive: true });
        stage.addEventListener('pointerleave', leave, { passive: true });
      }
    };
    updateListeners();
    finePointer.addEventListener('change', updateListeners);
    reducedMotion.addEventListener('change', updateListeners);
    return () => {
      cancelAnimationFrame(frame);
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerleave', leave);
      finePointer.removeEventListener('change', updateListeners);
      reducedMotion.removeEventListener('change', updateListeners);
      depth.style.transform = '';
      depth.style.willChange = '';
    };
  }, [revealed]);

  const paper = BOUQUET_SCENE.paper;
  const paperStyle: CSSProperties = {
    left: paper.x,
    top: paper.y,
    width: paper.width,
    height: paper.height,
    filter: wrappingFilter(wrapping),
  };

  return (
    <div
      ref={stageRef}
      className={`bouquet-art ${revealed ? 'is-revealed' : ''} ${className}`}
      data-bouquet-scene
      role="group"
      aria-label={`A bouquet with ${stems.length} flower ${stems.length === 1 ? 'stem' : 'stems'}`}
    >
      <div className="bouquet-scene">
        <div className="bouquet-depth" ref={depthRef}>
          <Image
            src={paper.source}
            alt=""
            width={1199}
            height={1312}
            sizes="(max-width: 600px) 70vw, 460px"
            className="bouquet-paper bouquet-paper-back"
            style={paperStyle}
            draggable={false}
          />

          {stems.map((stem) => {
            const depth = DEPTH_STYLES[stem.plane];
            const style: CSSProperties = {
              left: stem.position.x * 10,
              top: stem.position.y * 9,
              width: stem.width,
              height: stem.height,
              zIndex: stem.position.depth,
              transform: `translate(-50%, -50%) rotate(${stem.position.rotation}deg) translateZ(${depth.z}px)`,
            };
            const imageStyle: CSSProperties = {
              filter: `brightness(${depth.brightness}) contrast(${depth.contrast}) drop-shadow(0 ${depth.shadowY}px ${depth.shadowBlur}px rgba(35, 25, 20, ${depth.shadowAlpha}))`,
            };

            return (
              <span className="depth-bloom" data-plane={stem.plane} key={stem.key} style={style}>
                <span className="depth-bloom-image" style={imageStyle}>
                  <BotanicalFlower flower={stem.flower} sizes="(max-width: 600px) 150px, 220px" />
                </span>
                {inspect && (
                  <button
                    type="button"
                    className="bouquet-inspect-target"
                    onClick={() => inspect(stem.flower)}
                    aria-label={`Inspect ${stem.flower.name}. Meaning: ${stem.flower.meaning}.`}
                  />
                )}
              </span>
            );
          })}

          <Image
            src={paper.source}
            alt=""
            width={1199}
            height={1312}
            sizes="(max-width: 600px) 70vw, 460px"
            className="bouquet-paper bouquet-paper-front"
            style={{ ...paperStyle, clipPath: PAPER_FRONT_CLIP }}
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
