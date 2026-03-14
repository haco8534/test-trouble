import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const INPUT = path.join(__dirname, '画面遷移画像', 'Gemini_Generated_Image_d4l1bbd4l1bbd4l1.jpg');
const OUTPUT_DIR = path.join(__dirname, 'public', 'sprites');

// The image is 2760x1504, coordinates are at 2x scale
const S = 2; // scale factor

const sprites = [
  // Character portraits (large)
  { name: 'senpai_smile', x: 18 * S, y: 18 * S, width: 232 * S, height: 218 * S },
  { name: 'teacher_ai', x: 265 * S, y: 18 * S, width: 232 * S, height: 218 * S },
  { name: 'junior_panic', x: 510 * S, y: 18 * S, width: 232 * S, height: 218 * S },
  { name: 'boss', x: 758 * S, y: 18 * S, width: 232 * S, height: 218 * S },

  // Small senpai panic (bottom right)
  { name: 'senpai_panic', x: 1395 * S, y: 680 * S, width: 115 * S, height: 120 * S },

  // Channel/app icons (row 2)
  { name: 'icon_channel', x: 18 * S, y: 290 * S, width: 72 * S, height: 65 * S },
  { name: 'icon_devteam', x: 110 * S, y: 290 * S, width: 72 * S, height: 65 * S },
  { name: 'icon_devfrontend', x: 200 * S, y: 278 * S, width: 88 * S, height: 80 * S },
  { name: 'icon_teacher_ai', x: 375 * S, y: 290 * S, width: 65 * S, height: 65 * S },
  { name: 'icon_fire', x: 296 * S, y: 278 * S, width: 68 * S, height: 78 * S },

  // UI icons
  { name: 'icon_notification', x: 1070 * S, y: 55 * S, width: 60 * S, height: 60 * S },
  { name: 'icon_search', x: 1175 * S, y: 60 * S, width: 55 * S, height: 55 * S },
  { name: 'icon_settings', x: 1280 * S, y: 60 * S, width: 60 * S, height: 55 * S },
  { name: 'badge_hot', x: 1250 * S, y: 282 * S, width: 80 * S, height: 58 * S },

  // Channel label icons (top right)
  { name: 'label_general', x: 1070 * S, y: 8 * S, width: 80 * S, height: 40 * S },
  { name: 'label_devteam', x: 1170 * S, y: 8 * S, width: 90 * S, height: 40 * S },
  { name: 'label_dev_hot', x: 1280 * S, y: 2 * S, width: 95 * S, height: 48 * S },

  // Celebration / warning icons
  { name: 'icon_celebration', x: 1345 * S, y: 282 * S, width: 60 * S, height: 60 * S },
  { name: 'icon_warning', x: 1430 * S, y: 282 * S, width: 55 * S, height: 60 * S },
];

async function extract() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const image = sharp(INPUT);
  const metadata = await image.metadata();
  console.log(`Spritesheet: ${metadata.width}x${metadata.height}`);

  for (const sprite of sprites) {
    // Clamp to image bounds
    const left = Math.min(sprite.x, (metadata.width || 2760) - 1);
    const top = Math.min(sprite.y, (metadata.height || 1504) - 1);
    const width = Math.min(sprite.width, (metadata.width || 2760) - left);
    const height = Math.min(sprite.height, (metadata.height || 1504) - top);

    try {
      await sharp(INPUT)
        .extract({ left, top, width, height })
        .png()
        .toFile(path.join(OUTPUT_DIR, `${sprite.name}.png`));
      console.log(`✓ ${sprite.name}.png (${width}x${height})`);
    } catch (err) {
      console.error(`✗ ${sprite.name}: ${err}`);
    }
  }

  console.log('\nDone!');
}

extract();
