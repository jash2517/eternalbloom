import type { BouquetPayload } from './bouquet-schema';
import { flowers } from './botanical';
import {
  BOUQUET_SCENE,
  DEPTH_STYLES,
  PAPER_FRONT_EDGE,
  buildBouquetScene,
  wrappingFilter,
} from './bouquet-scene';

const posterThemes = {
  elegant: { background: '#f8f6f1', foreground: '#2c2925', accent: '#96331f', line: '#d6cfc3' },
  vintage: { background: '#f1e6d4', foreground: '#403128', accent: '#8c472e', line: '#c7b79d' },
  midnight: { background: '#202d3d', foreground: '#f8f6f1', accent: '#ecc7a2', line: '#65707d' },
  botanical: { background: '#eef1e7', foreground: '#293d32', accent: '#53674a', line: '#bcc8b1' },
} as const;

function loadImage(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('The flower artwork could not be loaded. Please try again.'));
    image.src = source;
  });
}

/** Preserve authored paragraphs and split overlong words without dropping characters. */
export function wrapMessageLines(
  context: Pick<CanvasRenderingContext2D, 'measureText'>,
  message: string,
  maxWidth: number,
): string[] {
  return message.replace(/\r\n?/g, '\n').split('\n').flatMap((paragraph) => {
    if (!paragraph.trim()) return [''];
    const lines: string[] = [];
    let line = '';
    for (const word of paragraph.trim().split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (context.measureText(next).width <= maxWidth) {
        line = next;
        continue;
      }
      if (line) lines.push(line);
      line = '';
      for (const character of Array.from(word)) {
        if (line && context.measureText(line + character).width > maxWidth) {
          lines.push(line);
          line = '';
        }
        line += character;
      }
    }
    if (line) lines.push(line);
    return lines;
  });
}

function fittedText(
  context: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  size: number,
  family: string,
) {
  let fontSize = size;
  context.font = `500 ${fontSize}px ${family}`;
  while (context.measureText(text).width > maxWidth && fontSize > 16) {
    fontSize -= 1;
    context.font = `500 ${fontSize}px ${family}`;
  }
  context.fillText(text, x, y, maxWidth);
}

function drawContainedImage(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number,
) {
  const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
  const drawnWidth = image.naturalWidth * scale;
  const drawnHeight = image.naturalHeight * scale;
  context.drawImage(image, -drawnWidth / 2, -drawnHeight / 2, drawnWidth, drawnHeight);
}

/** The same scene coordinates, clipping, filter order and depth order as BouquetArt. */
export function drawBouquetOnCanvas(
  context: CanvasRenderingContext2D,
  payload: BouquetPayload,
  wrapper: HTMLImageElement,
  flowerImages: Map<string, HTMLImageElement>,
  x: number,
  y: number,
  width: number,
) {
  const scale = width / BOUQUET_SCENE.width;
  const paper = BOUQUET_SCENE.paper;
  const counts = Object.fromEntries(payload.flowers.map((selection) => [selection.id, selection.count]));
  const stems = buildBouquetScene(counts, payload.seed, payload.greenerySeed ?? 17);

  context.save();
  context.translate(x, y);
  context.scale(scale, scale);
  context.filter = wrappingFilter(payload.wrapping);
  context.drawImage(wrapper, paper.x, paper.y, paper.width, paper.height);
  context.filter = 'none';

  for (const stem of stems) {
    const image = flowerImages.get(stem.flower.id);
    if (!image) continue;
    const depth = DEPTH_STYLES[stem.plane];
    context.save();
    context.translate(stem.position.x * 10, stem.position.y * 9);
    context.rotate(stem.position.rotation * Math.PI / 180);
    // Canvas filter lengths are output pixels, unlike the scaled scene geometry.
    context.filter = `brightness(${depth.brightness}) contrast(${depth.contrast}) drop-shadow(0 ${depth.shadowY * scale}px ${depth.shadowBlur * scale}px rgba(35, 25, 20, ${depth.shadowAlpha}))`;
    drawContainedImage(context, image, stem.width, stem.height);
    context.restore();
  }

  context.save();
  context.beginPath();
  PAPER_FRONT_EDGE.forEach(([edgeX, edgeY], index) => {
    const targetX = paper.x + edgeX * paper.width;
    const targetY = paper.y + edgeY * paper.height;
    if (index === 0) context.moveTo(targetX, targetY);
    else context.lineTo(targetX, targetY);
  });
  context.closePath();
  context.clip();
  context.filter = wrappingFilter(payload.wrapping);
  context.drawImage(wrapper, paper.x, paper.y, paper.width, paper.height);
  context.restore();
  context.restore();
}

/** Produces the actual download canvas, also available for visual/export verification. */
export async function renderKeepsake(payload: BouquetPayload): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('This browser could not prepare the keepsake.');

  const [wrapper, flowerImages] = await Promise.all([
    loadImage(BOUQUET_SCENE.paper.source),
    Promise.all(flowers.map(async (flower) => [flower.id, await loadImage(flower.image)] as const)),
    document.fonts.ready,
  ]);
  const theme = posterThemes[payload.card.theme];
  const serif = '"Cormorant Garamond", Georgia, serif';
  const sans = 'Inter, Arial, sans-serif';

  context.fillStyle = theme.background;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = theme.line;
  context.lineWidth = 1.5;
  context.strokeRect(46, 46, 988, 1828);

  context.textAlign = 'center';
  context.fillStyle = theme.foreground;
  context.font = `500 32px ${serif}`;
  context.fillText('EternalBloom', 540, 128);
  context.font = `500 78px ${serif}`;
  context.fillText('Flowers that keep', 540, 242);
  context.font = `italic 500 78px ${serif}`;
  context.fillText('on blooming.', 540, 322);
  context.font = `400 21px ${sans}`;
  context.fillStyle = theme.accent;
  fittedText(context, `A little garden for ${payload.card.recipient || 'you'}.`, 540, 380, 840, 24, sans);

  drawBouquetOnCanvas(context, payload, wrapper, new Map(flowerImages), 60, 390, 960);

  context.strokeStyle = theme.line;
  context.beginPath();
  context.moveTo(140, 1238);
  context.lineTo(940, 1238);
  context.stroke();
  context.textAlign = 'left';
  context.fillStyle = theme.foreground;
  fittedText(context, `Dear ${payload.card.recipient || 'you'},`, 150, 1305, 780, 34, serif);

  const messageTop = 1352;
  const messageHeight = 318;
  let fontSize = 32;
  let messageLines: string[] = [];
  let lineHeight = 42;
  while (fontSize >= 20) {
    context.font = `400 ${fontSize}px ${serif}`;
    messageLines = wrapMessageLines(context, payload.card.message, 780);
    lineHeight = fontSize * 1.32;
    if (messageLines.length * lineHeight <= messageHeight) break;
    fontSize -= 1;
  }
  if (fontSize < 20) {
    throw new Error('The note has too many line breaks to fit this keepsake. Try a note with fewer line breaks.');
  }
  messageLines.forEach((line, index) => context.fillText(line, 150, messageTop + index * lineHeight));

  context.textAlign = 'right';
  context.fillStyle = theme.accent;
  context.font = `400 26px ${serif}`;
  context.fillText('Sincerely,', 930, 1720);
  if (payload.card.sender) {
    context.fillStyle = theme.foreground;
    fittedText(context, payload.card.sender, 930, 1758, 780, 30, serif);
  }

  context.textAlign = 'center';
  const date = new Date(`${payload.card.date}T12:00:00`).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  context.fillStyle = theme.foreground;
  context.font = `400 18px ${sans}`;
  context.fillText(date, 540, 1815);
  context.fillStyle = theme.accent;
  context.font = `400 15px ${sans}`;
  context.fillText('Flowers that keep on blooming.', 540, 1848);
  return canvas;
}

export async function downloadKeepsake(payload: BouquetPayload): Promise<boolean> {
  const canvas = await renderKeepsake(payload);
  const imageBlob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!imageBlob) return false;

  const objectUrl = URL.createObjectURL(imageBlob);
  const downloadLink = document.createElement('a');
  downloadLink.href = objectUrl;
  downloadLink.download = 'eternalbloom-keepsake.png';
  document.body.appendChild(downloadLink);
  downloadLink.click();
  downloadLink.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  return true;
}
