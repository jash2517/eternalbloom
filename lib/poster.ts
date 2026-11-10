import type { BouquetPayload } from './bouquet-schema';
import { flowers } from './botanical';
import { flowerPosition } from './bouquet-layout';

const posterThemes = {
  elegant: { background: '#fbfaf5', foreground: '#173653', accent: '#bb4e31', line: '#b9dced' },
  vintage: { background: '#f4ede2', foreground: '#35404a', accent: '#b45a3d', line: '#d4c4a5' },
  midnight: { background: '#e8f0f6', foreground: '#173653', accent: '#bb4e31', line: '#9bc5df' },
  botanical: { background: '#f1f7f7', foreground: '#173653', accent: '#bb4e31', line: '#bbd9dd' },
} as const;

function loadImage(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Unable to load image ${source}`));
    image.src = source;
  });
}

function wrapMessageLines(
  context: CanvasRenderingContext2D,
  message: string,
  maxWidth: number,
): string[] {
  const words = message.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';

  for (const word of words) {
    const nextLine = line ? `${line} ${word}` : word;
    if (context.measureText(nextLine).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = nextLine;
    }
  }

  if (line) lines.push(line);
  return lines.slice(0, 7);
}

function roundedFrame(context: CanvasRenderingContext2D, color: string) {
  context.strokeStyle = color;
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(74, 46);
  context.lineTo(1006, 46);
  context.quadraticCurveTo(1034, 46, 1034, 74);
  context.lineTo(1034, 1846);
  context.quadraticCurveTo(1034, 1874, 1006, 1874);
  context.lineTo(74, 1874);
  context.quadraticCurveTo(46, 1874, 46, 1846);
  context.lineTo(46, 74);
  context.quadraticCurveTo(46, 46, 74, 46);
  context.stroke();
}

export async function downloadKeepsake(payload: BouquetPayload): Promise<boolean> {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;

  const context = canvas.getContext('2d');
  if (!context) return false;

  const theme = posterThemes[payload.card.theme];
  context.fillStyle = theme.background;
  context.fillRect(0, 0, canvas.width, canvas.height);
  roundedFrame(context, theme.line);

  context.textAlign = 'center';
  context.fillStyle = theme.accent;
  context.font = '600 22px Arial, sans-serif';
  context.fillText('E T E R N A L B L O O M', 540, 132);

  context.fillStyle = theme.foreground;
  context.font = '600 70px Arial, sans-serif';
  context.fillText('Flowers that keep', 540, 260);
  context.fillText('on blooming.', 540, 342);

  context.font = '500 23px Arial, sans-serif';
  context.fillStyle = theme.accent;
  context.fillText(`A GARDEN FOR ${payload.card.recipient.toUpperCase() || 'SOMEONE DEAR'}`, 540, 423);

  const [wrapperImage, ...flowerImages] = await Promise.all([
    loadImage('/images/decorative/cloud-paper-wrap.webp'),
    ...flowers.map((flower) => loadImage(flower.image)),
  ]);

  context.drawImage(wrapperImage, 270, 620, 540, 690);

  const flowerImageById = new Map(
    flowers.map((flower, index) => [flower.id, flowerImages[index]]),
  );
  const selectedStems = payload.flowers.flatMap((selection) => {
    const flower = flowers.find((item) => item.id === selection.id);
    return flower ? Array.from({ length: selection.count }, () => flower) : [];
  });

  selectedStems
    .map((flower, index) => ({
      flower,
      index,
      position: flowerPosition(index, selectedStems.length, payload.seed, payload.greenerySeed ?? 17),
    }))
    .sort((left, right) => left.position.depth - right.position.depth)
    .forEach(({ flower, position }) => {
      const flowerImage = flowerImageById.get(flower.id);
      if (!flowerImage) return;

      const width = 315;
      const height = 380;
      const centerX = 540 + (position.x - 50) * 5.4;
      const topY = 545 + (position.y - 35) * 3.1;

      context.save();
      context.translate(centerX, topY + height / 2);
      context.rotate((position.rotation * Math.PI) / 180);
      context.drawImage(flowerImage, -width / 2, -height / 2, width, height);
      context.restore();
    });

  context.textAlign = 'left';
  context.fillStyle = theme.foreground;
  context.font = '600 29px Georgia, serif';
  context.fillText(`Dear ${payload.card.recipient || 'you'},`, 170, 1405);

  context.font = 'italic 30px Georgia, serif';
  const messageLines = wrapMessageLines(context, payload.card.message, 740);
  messageLines.forEach((line, index) => context.fillText(line, 170, 1460 + index * 42));

  context.textAlign = 'right';
  context.fillStyle = theme.accent;
  context.font = '500 23px Georgia, serif';
  context.fillText('Sincerely,', 910, 1740);
  if (payload.card.sender) {
    context.fillStyle = theme.foreground;
    context.font = '500 25px Georgia, serif';
    context.fillText(payload.card.sender, 910, 1774);
  }

  context.textAlign = 'center';
  const date = new Date(`${payload.card.date}T12:00:00`).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  context.fillStyle = theme.foreground;
  context.font = '18px Arial, sans-serif';
  context.fillText(date, 540, 1790);
  context.fillStyle = theme.accent;
  context.font = '16px Arial, sans-serif';
  context.fillText('CRAFTED WITH ETERNALBLOOM', 540, 1832);

  const imageBlob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, 'image/png');
  });

  if (!imageBlob) return false;

  const objectUrl = URL.createObjectURL(imageBlob);
  const downloadLink = document.createElement('a');
  downloadLink.href = objectUrl;
  downloadLink.download = 'eternalbloom-keepsake.png';
  downloadLink.click();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);

  return true;
}
