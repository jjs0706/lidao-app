export interface SandboxElement {
  id: string;
  name: string;
  category: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  zIndex: number;
}

export interface SandboxAction {
  id: string;
  sessionId: string;
  timestamp: string;
  actionType: 'add' | 'move' | 'rotate' | 'scale' | 'delete';
  elementId: string;
  elementName: string;
  elementCategory: string;
  positionX: number;
  positionY: number;
  rotation: number;
  scale: number;
  zIndex: number;
}

export interface SandboxSession {
  id: string;
  createdAt: string;
  updatedAt: string;
  moodBefore?: number;
  moodAfter?: number;
  notes?: string;
  actions: SandboxAction[];
  elements: SandboxElement[];
}

export const SANDBOX_SESSIONS_KEY = 'lidao_sandbox_sessions';

export const getSandboxSessions = (): SandboxSession[] => {
  const sessionsStr = localStorage.getItem(SANDBOX_SESSIONS_KEY);
  if (sessionsStr) {
    return JSON.parse(sessionsStr);
  }
  return [];
};

export const saveSandboxSessions = (sessions: SandboxSession[]): void => {
  localStorage.setItem(SANDBOX_SESSIONS_KEY, JSON.stringify(sessions));
};

export const addSandboxSession = (session: SandboxSession): void => {
  const sessions = getSandboxSessions();
  sessions.unshift(session);
  saveSandboxSessions(sessions);
};

export const updateSandboxSession = (id: string, updatedSession: Partial<SandboxSession>): void => {
  const sessions = getSandboxSessions();
  const index = sessions.findIndex(s => s.id === id);
  if (index !== -1) {
    sessions[index] = { ...sessions[index], ...updatedSession };
    saveSandboxSessions(sessions);
  }
};

export const deleteSandboxSession = (id: string): void => {
  const sessions = getSandboxSessions();
  const filteredSessions = sessions.filter(s => s.id !== id);
  saveSandboxSessions(filteredSessions);
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
