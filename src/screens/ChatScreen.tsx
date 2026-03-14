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
import FireParticles from '../components/FireParticles';

interface ChatScreenProps {
  phase: GamePhase;
  messages: ChatMessageType[];
  onZenMessage?: (message: string) => void;
  onGotIt?: () => void;
  onSubmitSolution?: (solution: string) => void;
  onNextChallenge?: () => void;
  countdown?: number;
  isThumbsUp?: boolean;
}

export default function ChatScreen({
  phase,
  messages,
  onZenMessage,
  onGotIt,
  onSubmitSolution,
  onNextChallenge,
  countdown,
  isThumbsUp,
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

      {/* Persistent fire particles during trouble mode */}
      {isTrouble && (
        <FireParticles
          intensity="low"
          active={true}
          className="z-30"
        />
      )}

      <StatusBar phase={phase} countdown={countdown} />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar phase={phase} isThumbsUp={isThumbsUp} />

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
            <div className="px-6 py-5 bg-celebration-bg border-t-2 border-celebration-border">
              <div className="flex items-center gap-5">
                <span className="text-celebration-muted text-xl font-pixel">+</span>
                <span className="text-celebration-muted text-lg font-pixel flex-1">@you</span>
                <motion.button
                  onClick={onNextChallenge}
                  className="pixel-btn bg-blue-800 text-blue-200 font-pixel text-xl px-7 py-4"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97, y: 1 }}
                >
                  [次のトラブルへ Next Challenge]
                </motion.button>
                <span className="text-celebration-muted text-xl">😊</span>
                <span className="text-celebration-muted text-xl">🎤</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Trouble mode: pulsing fire-edge vignette */}
      {isTrouble && (
        <motion.div
          className="fixed inset-0 pointer-events-none z-30"
          animate={{
            opacity: [0.6, 1, 0.6, 0.9, 0.7],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            background: 'radial-gradient(ellipse at center, transparent 35%, rgba(180,0,0,0.25) 70%, rgba(255,50,0,0.15) 100%)',
          }}
        />
      )}

      {/* Trouble mode: bottom fire glow */}
      {isTrouble && (
        <motion.div
          className="fixed bottom-0 left-0 right-0 pointer-events-none z-30"
          animate={{
            opacity: [0.4, 0.7, 0.4, 0.6, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            height: '80px',
            background: 'linear-gradient(to top, #ff440030 0%, #ff220015 50%, transparent 100%)',
            filter: 'blur(8px)',
          }}
        />
      )}
    </motion.div>
  );
}
