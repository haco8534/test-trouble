import type { GamePhase } from '../types';

interface ChannelHeaderProps {
  phase: GamePhase;
}

export default function ChannelHeader({ phase }: ChannelHeaderProps) {
  const isTrouble = phase === 'trouble';
  const isCelebration = phase === 'celebration';

  const t = isTrouble
    ? {
        bg: 'bg-trouble-surface',
        border: 'border-trouble-border',
        title: 'text-trouble-text',
        tab: 'text-trouble-highlight',
        tabMuted: 'text-trouble-muted',
        searchBg: 'bg-trouble-bg pixel-border-inset',
        searchText: 'text-trouble-muted',
      }
    : isCelebration
      ? {
          bg: 'bg-celebration-surface',
          border: 'border-celebration-border',
          title: 'text-celebration-text',
          tab: 'text-celebration-highlight',
          tabMuted: 'text-celebration-muted',
          searchBg: 'bg-celebration-bg pixel-border-inset',
          searchText: 'text-celebration-muted',
        }
      : {
          bg: 'bg-zen-surface',
          border: 'border-zen-border',
          title: 'text-zen-text',
          tab: 'text-zen-highlight',
          tabMuted: 'text-zen-muted',
          searchBg: 'bg-zen-bg pixel-border-inset',
          searchText: 'text-zen-muted',
        };

  const channelName = isTrouble ? 'Main Chat' : isCelebration ? 'Main Chat' : '#general';

  const tabs = isTrouble
    ? ['Generals', 'Members', 'Messages']
    : isCelebration
      ? ['General', 'Members', 'Messages']
      : ['Channels', 'Members', 'Messages'];

  return (
    <div className={`${t.bg} border-b-2 ${t.border} px-5 py-3`}>
      <div className="flex items-center justify-between mb-2">
        <h2 className={`text-xl font-pixel ${t.title}`}>{channelName}</h2>
        <div className="flex items-center gap-3">
          <div className={`flex items-center px-3 py-1.5 text-sm font-pixel ${t.searchBg}`}>
            <span className="mr-2">🔍</span>
            <span className={t.searchText}>Search</span>
          </div>
          <span className={`${t.tab} text-base cursor-pointer font-pixel`}>@</span>
          <span className={`${t.tab} text-base cursor-pointer font-pixel`}>⋮</span>
        </div>
      </div>
      <div className="flex gap-5">
        {tabs.map((tab, i) => (
          <span
            key={tab}
            className={`text-sm font-pixel cursor-pointer transition-colors ${
              i === 0 ? t.tab : t.tabMuted
            }`}
          >
            {tab}
          </span>
        ))}
      </div>
    </div>
  );
}
