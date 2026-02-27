
export enum ContainmentLevel {
  STABLE = 'STABLE',
  BREACH = 'BREACH',
  OMEGA = 'OMEGA',
  REBIRTH = 'REBIRTH'
}

export interface Protocol {
  id: number;
  title: string;
  objective: string;
  condition: string;
  response: string[];
  note?: string;
}

export interface Incident {
  id: string;
  timestamp: Date;
  type: string;
  description: string;
  status: 'LOGGED' | 'ESCALATED' | 'IGNORED';
}

export interface ScanResult {
  detected: boolean;
  gLevel: number;
  form: string;
  threatLevel: string;
  recommendedProtocol: string;
  aiCommentary: string;
}
