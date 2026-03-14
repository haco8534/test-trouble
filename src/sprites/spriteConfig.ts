/**
 * Sprite positions in the spritesheet (spritesheet.jpg)
 * Each sprite is defined by its position and size in the original image.
 * The spritesheet image is approximately 1500 x 800 pixels.
 */

export interface SpriteConfig {
  x: number;      // left position in px
  y: number;      // top position in px
  width: number;  // sprite width in px
  height: number; // sprite height in px
}

// Character avatars (large portraits ~230x220px each)
export const SPRITES = {
  // Row 1: Character portraits
  senpai_smile: { x: 18, y: 18, width: 230, height: 220 },
  teacher_ai: { x: 265, y: 18, width: 230, height: 220 },
  junior_panic: { x: 510, y: 18, width: 230, height: 220 },
  boss: { x: 758, y: 18, width: 230, height: 220 },

  // Small bottom-right senpai (panic version ~120x120)
  senpai_panic: { x: 1395, y: 680, width: 120, height: 120 },

  // Channel icons (row 2, small ~60x60)
  channel_icon: { x: 18, y: 290, width: 72, height: 65 },
  dev_team_icon: { x: 110, y: 290, width: 72, height: 65 },
  dev_frontend_icon: { x: 203, y: 280, width: 85, height: 75 },
  teacher_ai_icon: { x: 375, y: 290, width: 65, height: 65 },

  // UI icons
  fire_icon: { x: 300, y: 280, width: 65, height: 75 },
  notification_icon: { x: 1070, y: 60, width: 55, height: 55 },
  search_icon: { x: 1180, y: 60, width: 55, height: 55 },
  settings_icon: { x: 1290, y: 60, width: 55, height: 55 },
  hot_badge: { x: 1255, y: 285, width: 75, height: 55 },
} as const;

export type SpriteName = keyof typeof SPRITES;
