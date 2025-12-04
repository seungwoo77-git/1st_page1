export enum UserCategory {
  STUDY = 'STUDY',
  RECLUSE = 'RECLUSE',
  RESTED = 'RESTED'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}
