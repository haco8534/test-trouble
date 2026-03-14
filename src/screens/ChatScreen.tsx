import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import type { ChatMessage as ChatMessageType, GamePhase } from '../types';
import StatusBar from '../components/StatusBar';
import Sidebar from '../components/Sidebar';
import ChannelHeader from '../components/ChannelHeader';
import ChatMessage from '../components/ChatMessage';
import ZenInput from '../components/ZenInput';
import MessageInput from '../components/MessageInput';
import CelebrationEffects from '../components/CelebrationEffects';

interface ChatScreenProps {
  phase: GamePhase;
  messages: ChatMessageType[];
  onZenMessage?: (message: string) => void;
  onGotIt?: () => void;
  onSubmitSolution?: (solution: string) => void;
  onNextChallenge?: () => void;
  countdown?: number;
}

export default function ChatScreen({
  phase,
  messages,
  onZenMessage,
  onGotIt,
  onSubmitSolution,
  onNextChallenge,
  countdown,
}: ChatScreenProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isTrouble = phase === 'trouble';
  const isCelebration = phase === 'celebration';
  const isZen = phase === 'zen' || phase === 'glitch';

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const mainBg = isTrouble
    ? 'bg-trouble-bg'
    : isCelebration
      ? 'bg-celebration-bg'
      : 'bg-zen-bg';

  const shakeVariants = {
    idle: { x: 0, y: 0 },
    shake: {
      x: [0, -2, 2, -1, 1, 0],
      y: [0, 1, -1, 1, -1, 0],
      transition: {
        duration: 0.4,
        repeat: Infinity,
        repeatDelay: 4,
      },
    },
  };

  return (
    <motion.div
      className="h-screen flex flex-col overflow-hidden relative crt-scanlines crt-vignette"
      variants={shakeVariants}
      animate={isTrouble ? 'shake' : 'idle'}
    >
      {isCelebration && <CelebrationEffects />}

      <StatusBar phase={phase} countdown={countdown} />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar phase={phase} />

        <div className={`flex-1 flex flex-col ${mainBg}`}>
          <ChannelHeader phase={phase} />

          <div className="flex-1 overflow-y-auto">
            {messages.map((msg, i) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.2 }}
              >
                <ChatMessage message={msg} phase={phase} />
              </motion.div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Zen Mode: text input + Got it button */}
          {isZen && onZenMessage && onGotIt && (
            <ZenInput onSendMessage={onZenMessage} onGotIt={onGotIt} />
          )}

          {/* Trouble Mode: solution input */}
          {isTrouble && onSubmitSolution && (
            <MessageInput
              phase={phase}
              onSubmit={onSubmitSolution}
              placeholder="[Enter specific solution...]"
              buttonLabel="送信"
            />
          )}

          {/* Celebration: next challenge button */}
          {isCelebration && onNextChallenge && (
            <div className="px-5 py-4 bg-celebration-bg border-t-2 border-celebration-border">
              <div className="flex items-center gap-4">
                <span className="text-celebration-muted text-lg font-pixel">+</span>
                <span className="text-celebration-muted text-base font-pixel flex-1">@senpai</span>
                <motion.button
                  onClick={onNextChallenge}
                  className="pixel-btn bg-blue-800 text-blue-200 font-pixel text-base px-5 py-3"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97, y: 1 }}
                >
                  [次のトラブルへ Next Challenge]
                </motion.button>
                <span className="text-celebration-muted text-lg">😊</span>
                <span className="text-celebration-muted text-lg">🎤</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {isTrouble && (
        <div
          className="fixed inset-0 pointer-events-none z-30"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 40%, rgba(180,0,0,0.2) 100%)',
          }}
        />
      )}
    </motion.div>
  );
}
