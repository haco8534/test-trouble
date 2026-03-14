import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGameState } from './hooks/useGameState';
import ChatScreen from './screens/ChatScreen';
import GlitchOverlay from './components/GlitchOverlay';

function App() {
  const {
    phase,
    zenMessages,
    troubleMessages,
    celebrationMessages,
    countdown,
    setCountdown,
    isGlitching,
    isThumbsUp,
    handleZenMessage,
    handleGotIt,
    handleSubmitSolution,
    handleNextChallenge,
  } = useGameState();

  // Countdown timer for trouble mode
  useEffect(() => {
    if (phase !== 'trouble') return;

    const interval = setInterval(() => {
      setCountdown((prev: number) => {
        if (prev <= 0) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [phase, setCountdown]);

  // Get current messages based on phase
  const getCurrentMessages = () => {
    switch (phase) {
      case 'zen':
      case 'glitch':
        return zenMessages;
      case 'trouble':
        return troubleMessages;
      case 'celebration':
        return celebrationMessages;
      default:
        return zenMessages;
    }
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={phase === 'glitch' ? 'zen' : phase}
          initial={phase !== 'zen' ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ChatScreen
            phase={phase}
            messages={getCurrentMessages()}
            onZenMessage={handleZenMessage}
            onGotIt={handleGotIt}
            onSubmitSolution={handleSubmitSolution}
            onNextChallenge={handleNextChallenge}
            countdown={countdown}
            isThumbsUp={isThumbsUp}
          />
        </motion.div>
      </AnimatePresence>

      {/* Glitch overlay */}
      <AnimatePresence>
        {isGlitching && <GlitchOverlay active={isGlitching} />}
      </AnimatePresence>
    </div>
  );
}

export default App;
