export type GamePhase = 'zen' | 'glitch' | 'trouble' | 'celebration';

export interface ChatMessage {
  id: string;
  sender: string;
  senderRole: 'user' | 'teacher' | 'kouhai' | 'boss' | 'system';
  content: string;
  timestamp: string;
  codeBlock?: string;
}

export interface Channel {
  name: string;
  hasNotification?: boolean;
  tag?: string; // e.g. "HOT", "NOT"
}

export interface Member {
  name: string;
  role: string;
  online: boolean;
}
