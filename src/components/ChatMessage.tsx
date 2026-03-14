import type { ChatMessage as ChatMessageType, GamePhase } from '../types';
import SpriteAvatar from './SpriteAvatar';

interface ChatMessageProps {
  message: ChatMessageType;
  phase: GamePhase;
}

function getAvatarSprite(role: ChatMessageType['senderRole'], _phase: GamePhase): string {
  switch (role) {
    case 'user': return 'senpai_smile';
    case 'teacher': return 'teacher_ai';
    case 'kouhai': return 'junior_panic';
    case 'boss': return 'boss';
    case 'system': return 'icon_teacher_ai';
    default: return 'senpai_smile';
  }
}

export default function ChatMessage({ message, phase }: ChatMessageProps) {
  const isTrouble = phase === 'trouble';
  const isCelebration = phase === 'celebration';

  const senderColor = (() => {
    switch (message.senderRole) {
      case 'user':
        return isTrouble ? 'text-yellow-300' : isCelebration ? 'text-celebration-highlight' : 'text-zen-highlight';
      case 'teacher':
        return 'text-cyan-300';
      case 'kouhai':
        return isCelebration ? 'text-celebration-highlight' : 'text-orange-300';
      case 'boss':
        return 'text-trouble-highlight';
      case 'system':
        return 'text-celebration-highlight';
      default:
        return 'text-slate-300';
    }
  })();

  const textColor = isTrouble
    ? 'text-trouble-text'
    : isCelebration
      ? 'text-celebration-text'
      : 'text-zen-text';

  const avatarBorder = isTrouble
    ? 'border-trouble-border'
    : isCelebration
      ? 'border-celebration-border'
      : 'border-zen-border';

  const avatarSprite = getAvatarSprite(message.senderRole, phase);
  const avatarSize = message.senderRole === 'system' ? 48 : 56;

  return (
    <div className="flex gap-4 px-5 py-4 hover:bg-white/[0.04] transition-colors">
      {/* Pixel Sprite Avatar */}
      <SpriteAvatar
        sprite={avatarSprite}
        size={avatarSize}
        className={avatarBorder}
      />

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2 mb-1">
          <span className={`font-pixel text-base ${senderColor}`}>
            {message.sender}:
          </span>
        </div>

        <p className={`text-base leading-relaxed font-pixel ${textColor} whitespace-pre-wrap`}>
          {message.content}
        </p>

        {message.codeBlock && (
          <div className="mt-3 pixel-panel overflow-hidden border-trouble-border">
            <div className="bg-black/50 px-4 py-1.5 border-b-2 border-trouble-border">
              <span className="text-trouble-accent text-xs font-pixel-en">// Solution code</span>
            </div>
            <pre className="bg-black/30 px-4 py-3 text-sm font-pixel text-trouble-text overflow-x-auto leading-relaxed">
              <code>{message.codeBlock}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
