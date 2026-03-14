import type { GamePhase } from '../types';
import SpriteAvatar from './SpriteAvatar';

interface SidebarProps {
  phase: GamePhase;
}

export default function Sidebar({ phase }: SidebarProps) {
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
    <div className={`w-60 flex-shrink-0 ${t.bg} border-r-2 ${t.border} flex flex-col select-none`}>
      {/* Logo / Title */}
      <div className={`px-4 py-4 border-b-2 ${t.border}`}>
        <div className="flex items-center gap-3">
          <SpriteAvatar sprite="icon_teacher_ai" size={42} className={t.border} />
          <div>
            <h1 className={`font-pixel-en text-xs ${t.title} leading-relaxed`}>
              Hello,
            </h1>
            <h1 className={`font-pixel-en text-xs ${t.title} leading-relaxed`}>
              Trouble.
            </h1>
          </div>
        </div>
      </div>

      {/* Channels */}
      <div className="px-3 py-4">
        <p className={`text-xs font-pixel uppercase tracking-wider px-2 mb-3 ${t.muted}`}>
          Channels
        </p>
        {channels.map((ch) => (
          <div
            key={ch.name}
            className={`flex items-center gap-2 px-3 py-2 cursor-pointer transition-colors ${
              ch.active ? t.channelActive : t.hover
            }`}
          >
            <span className={`${t.channel} text-base font-pixel`}># {ch.name}</span>
            {ch.tag === 'HOT' && (
              <img
                src="/sprites/badge_hot.png"
                alt="HOT"
                className="h-5"
                style={{ imageRendering: 'pixelated' }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className={`mx-4 pixel-divider ${t.muted}`} />

      {/* Members */}
      <div className="px-3 py-4">
        <div className="flex items-center justify-between px-2 mb-3">
          <p className={`text-xs font-pixel uppercase tracking-wider ${t.muted}`}>
            Members
          </p>
          <span className={`text-lg ${t.muted} cursor-pointer`}>+</span>
        </div>

        <div className="space-y-3 px-1">
          {/* Senpai */}
          <div className="flex items-center gap-3">
            <SpriteAvatar sprite="senpai_smile" size={36} className={t.border} />
            <span className={`${t.channel} text-sm font-pixel`}>@senpai</span>
          </div>

          {/* Phase-specific members */}
          {isZen && (
            <div className="flex items-center gap-3">
              <SpriteAvatar sprite="teacher_ai" size={36} className={t.border} />
              <span className={`${t.channel} text-sm font-pixel`}>TeacherAI</span>
            </div>
          )}

          {(isTrouble || (!isZen && !isTrouble)) && (
            <>
              <div className="flex items-center gap-3">
                <SpriteAvatar sprite="junior_panic" size={36} className={t.border} />
                <span className={`${t.channel} text-sm font-pixel`}>後輩 (AI-01)</span>
              </div>
              <div className="flex items-center gap-3">
                <SpriteAvatar sprite="boss" size={36} className={t.border} />
                <span className={`${t.channel} text-sm font-pixel`}>上司 (AI-02)</span>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex-1" />
    </div>
  );
}
