interface SpriteAvatarProps {
  sprite: string;
  size?: number;
  className?: string;
}

/**
 * Displays a pre-extracted sprite image from /sprites/ directory.
 */
export default function SpriteAvatar({
  sprite,
  size = 56,
  className = '',
}: SpriteAvatarProps) {
  return (
    <div
      className={`flex-shrink-0 pixel-border overflow-hidden ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
      }}
    >
      <img
        src={`/sprites/${sprite}.png`}
        alt={sprite}
        className="w-full h-full object-cover"
        style={{ imageRendering: 'pixelated' }}
      />
    </div>
  );
}
