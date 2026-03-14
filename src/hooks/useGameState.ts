import { useState, useCallback } from 'react';
import type { GamePhase, ChatMessage } from '../types';

const ZEN_MESSAGES: ChatMessage[] = [
  {
    id: 'z1',
    sender: '@you',
    senderRole: 'user',
    content: 'React の useEffect のクリーンアップ関数って何？',
    timestamp: '10:00',
  },
  {
    id: 'z2',
    sender: 'TeacherAI',
    senderRole: 'teacher',
    content:
      'cleanup関数は useEffect の return に定義します。メモリリークを防ぐため、コンポーネントのアンマウント時やエフェクトの再実行前に呼ばれます。例えば setInterval や addEventListener の解除に使います。',
    timestamp: '10:01',
  },
];

const TROUBLE_MESSAGES: ChatMessage[] = [
  {
    id: 't1',
    sender: '上司(AI-02)',
    senderRole: 'boss',
    content: '@you おい！デモ動かないって！どうなってんだ！早く直せ！',
    timestamp: '10:05',
  },
  {
    id: 't2',
    sender: '後輩(AI-01)',
    senderRole: 'kouhai',
    content:
      '先輩、すみません…useEffectでsetIntervalを使ったんですが、なんかタイマーが止まらなくて画面がバグってます…助けてください！',
    timestamp: '10:06',
    codeBlock: `// 後輩が書いた問題のコード
useEffect(() => {
  const timer = setInterval(() => {
    console.log('tick');
  }, 1000);
  // ← cleanup関数を書き忘れている！
}, []);`,
  },
];

const CELEBRATION_MESSAGES: ChatMessage[] = [
  {
    id: 'c1',
    sender: '後輩(AI-01)',
    senderRole: 'kouhai',
    content: '直りました！！先輩神！！✨ 本当に助かりました！完璧な指示でした！',
    timestamp: '10:15',
  },
  {
    id: 'c2',
    sender: 'Hello, Trouble.',
    senderRole: 'system',
    content:
      'Welcome to Brand New "Hello World."\nあなたの言葉で危機を救った今、真の理解に到達しました。🎉',
    timestamp: '10:15',
  },
];

// Simulated teacher responses for demo
const TEACHER_RESPONSES = [
  'なるほど、良い質問ですね！useEffectのクリーンアップは、コンポーネントがアンマウントされるとき、もしくは依存配列の値が変わって再実行される直前に呼ばれます。これにより、不要なリソース（タイマー、イベントリスナーなど）を確実に解放できます。',
  'はい、具体的には `return () => { /* cleanup処理 */ }` という形で書きます。例えば `setInterval` を使った場合、cleanup関数で `clearInterval` を呼ばないと、タイマーが残り続けてメモリリークの原因になります。',
  'その通り！依存配列を空 `[]` にすると、マウント時に1回だけ実行されます。cleanup関数はアンマウント時に1回だけ呼ばれます。依存配列に値を入れると、その値が変わるたびにcleanup→再実行のサイクルが回ります。',
];

export function useGameState() {
  const [phase, setPhase] = useState<GamePhase>('zen');
  const [zenMessages, setZenMessages] = useState<ChatMessage[]>(ZEN_MESSAGES);
  const [troubleMessages, setTroubleMessages] = useState<ChatMessage[]>(TROUBLE_MESSAGES);
  const [celebrationMessages] = useState<ChatMessage[]>(CELEBRATION_MESSAGES);
  const [userInput, setUserInput] = useState('');
  const [countdown, setCountdown] = useState(552); // 09:12 in seconds
  const [isGlitching, setIsGlitching] = useState(false);
  const [isThumbsUp, setIsThumbsUp] = useState(false);
  const [zenResponseIndex, setZenResponseIndex] = useState(0);

  const triggerGlitch = useCallback(() => {
    setIsThumbsUp(false);
    setIsGlitching(true);
    setPhase('glitch');

    // After fire transition animation, transition to trouble mode
    setTimeout(() => {
      setIsGlitching(false);
      setPhase('trouble');
    }, 4000);
  }, []);

  const handleZenMessage = useCallback(
    (message: string) => {
      if (!message.trim()) return;

      // Add user message
      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        sender: '@you',
        senderRole: 'user',
        content: message,
        timestamp: '10:01',
      };
      setZenMessages((prev) => [...prev, userMsg]);

      // Simulate teacher response after a delay
      setTimeout(() => {
        const response = TEACHER_RESPONSES[zenResponseIndex % TEACHER_RESPONSES.length];
        const teacherMsg: ChatMessage = {
          id: `t-${Date.now()}`,
          sender: 'TeacherAI',
          senderRole: 'teacher',
          content: response,
          timestamp: '10:02',
        };
        setZenMessages((prev) => [...prev, teacherMsg]);
        setZenResponseIndex((prev) => prev + 1);
      }, 800);
    },
    [zenResponseIndex],
  );

  const handleGotIt = useCallback(() => {
    // Add user's "Got it" message
    const gotItMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: '@you',
      senderRole: 'user',
      content: '完全に理解した (Got it!)',
      timestamp: '10:02',
    };
    setZenMessages((prev) => [...prev, gotItMsg]);

    // Show thumbs up immediately
    setIsThumbsUp(true);

    // Trigger glitch after thumbs up display
    setTimeout(() => {
      triggerGlitch();
    }, 1200);
  }, [triggerGlitch]);

  const handleSubmitSolution = useCallback(
    (solution: string) => {
      if (!solution.trim()) return;

      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        sender: '@you',
        senderRole: 'user',
        content: solution,
        timestamp: '10:10',
      };
      setTroubleMessages((prev) => [...prev, userMsg]);
      setUserInput('');

      // Simulate evaluation delay then celebrate
      setTimeout(() => {
        setPhase('celebration');
      }, 1500);
    },
    [],
  );

  const handleNextChallenge = useCallback(() => {
    setPhase('zen');
    setZenMessages(ZEN_MESSAGES);
    setTroubleMessages(TROUBLE_MESSAGES);
    setUserInput('');
    setCountdown(552);
  }, []);

  return {
    phase,
    zenMessages,
    troubleMessages,
    celebrationMessages,
    userInput,
    setUserInput,
    countdown,
    setCountdown,
    isGlitching,
    isThumbsUp,
    handleZenMessage,
    handleGotIt,
    handleSubmitSolution,
    handleNextChallenge,
  };
}
