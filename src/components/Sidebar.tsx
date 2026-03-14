import type { GamePhase } from '../types';
import SpriteAvatar from './SpriteAvatar';
import UndertaleCharacter from './UndertaleCharacter';

interface SidebarProps {
  phase: GamePhase;
  isThumbsUp?: boolean;
}

export default function Sidebar({ phase, isThumbsUp }: SidebarProps) {
  const isZen = phase === 'zen' || phase === 'glitch';
  const isTrouble = phase === 'trouble';

  const t = isZen
    ? {
        bg: 'bg-zen-sidebar',
        border: 'border-zen-border',
        title: 'text-zen-highlight',
        channel: 'text-zen-text',
        channelActive: 'bg-zen-border/60',
        hover: 'hover:bg-zen-border/40',
        muted: 'text-zen-muted',
      }
    : isTrouble
      ? {
          bg: 'bg-trouble-sidebar',
          border: 'border-trouble-border',
          title: 'text-trouble-highlight',
          channel: 'text-trouble-text',
          channelActive: 'bg-trouble-border/60',
          hover: 'hover:bg-trouble-border/40',
          muted: 'text-trouble-muted',
        }
      : {
          bg: 'bg-celebration-sidebar',
          border: 'border-celebration-border',
          title: 'text-celebration-highlight',
          channel: 'text-celebration-text',
          channelActive: 'bg-celebration-border/60',
          hover: 'hover:bg-celebration-border/40',
          muted: 'text-celebration-muted',
        };

  const channels = isTrouble
    ? [
        { name: 'dev-frontend', active: true, tag: 'HOT' as const },
        { name: 'dev-backend', active: false, tag: null },
      ]
    : [
        { name: 'general', active: true, tag: null },
        { name: 'dev-team', active: false, tag: null },
      ];

  return (
    <div className={`w-72 flex-shrink-0 ${t.bg} border-r-2 ${t.border} flex flex-col select-none overflow-hidden`}>
      {/* Logo / Title */}
      <div className={`px-5 py-5 border-b-2 ${t.border}`}>
        <div className="flex items-center gap-4">
          <SpriteAvatar sprite="icon_teacher_ai" size={52} className={t.border} />
          <div>
            <h1 className={`font-pixel-en text-sm ${t.title} leading-relaxed`}>
              Hello,
            </h1>
            <h1 className={`font-pixel-en text-sm ${t.title} leading-relaxed`}>
              Trouble.
            </h1>
          </div>
        </div>
      </div>

      {/* Channels */}
      <div className="px-4 py-5">
        <p className={`text-sm font-pixel uppercase tracking-wider px-3 mb-4 ${t.muted}`}>
          Channels
        </p>
        {channels.map((ch) => (
          <div
            key={ch.name}
            className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${
              ch.active ? t.channelActive : t.hover
            }`}
          >
            <span className={`${t.channel} text-xl font-pixel`}># {ch.name}</span>
            {ch.tag === 'HOT' && (
              <img
                src="/sprites/badge_hot.png"
                alt="HOT"
                className="h-6"
                style={{ imageRendering: 'pixelated' }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className={`mx-5 pixel-divider ${t.muted}`} />

      {/* Members */}
      <div className="px-4 py-5">
        <div className="flex items-center justify-between px-3 mb-4">
          <p className={`text-sm font-pixel uppercase tracking-wider ${t.muted}`}>
            Members
          </p>
          <span className={`text-xl ${t.muted} cursor-pointer`}>+</span>
        </div>

        <div className="space-y-4 px-2">
          {/* Senpai */}
          <div className="flex items-center gap-4">
            <SpriteAvatar sprite="senpai_smile" size={48} className={t.border} />
            <span className={`${t.channel} text-lg font-pixel`}>@you</span>
          </div>

          {/* Phase-specific members */}
          {isZen && (
            <div className="flex items-center gap-4">
              <SpriteAvatar sprite="teacher_ai" size={48} className={t.border} />
              <span className={`${t.channel} text-lg font-pixel`}>TeacherAI</span>
            </div>
          )}

          {(isTrouble || (!isZen && !isTrouble)) && (
            <>
              <div className="flex items-center gap-4">
                <SpriteAvatar sprite="junior_panic" size={48} className={t.border} />
                <span className={`${t.channel} text-lg font-pixel`}>後輩 (AI-01)</span>
              </div>
              <div className="flex items-center gap-4">
                <SpriteAvatar sprite="boss" size={48} className={t.border} />
                <span className={`${t.channel} text-lg font-pixel`}>上司 (AI-02)</span>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex-1" />

      {/* Undertale-style decomposed character at bottom */}
      <div className={`relative z-50 flex items-center justify-center border-t-2 ${t.border} flex-shrink-0`} style={{ height: '220px', overflow: 'visible' }}>
        <UndertaleCharacter phase={phase} isThumbsUp={isThumbsUp} />
      </div>
    </div>
  );
}
