import { useState, useEffect } from 'react';

export interface SituationalLog {
  id: string;
  practice: string;
  timestamp: string;
  note: string;
}

export interface DailyScorecard {
  morningIntention: boolean;
  negativeVisualization: boolean;
  eveningAudit: boolean;
  auditNotes: string;
}

export interface StoicState {
  currentDate: string;
  dailyScorecard: DailyScorecard;
  situationalLogs: SituationalLog[];
  history: Record<string, DailyScorecard>;
}

const getTodayString = () => new Date().toISOString().split('T')[0];

const defaultState: StoicState = {
  currentDate: getTodayString(),
  dailyScorecard: {
    morningIntention: false,
    negativeVisualization: false,
    eveningAudit: false,
    auditNotes: ''
  },
  situationalLogs: [],
  history: {}
};

const STORE_KEY = 'stoic-os-v1';

export function useStoicStore() {
  const [state, setState] = useState<StoicState>(() => {
    try {
      const item = window.localStorage.getItem(STORE_KEY);
      if (item) {
        const parsed = JSON.parse(item) as StoicState;
        // Daily reset logic
        const today = getTodayString();
        const history = parsed.history || {};
        
        if (parsed.currentDate !== today) {
          return {
            ...parsed,
            history: {
              ...history,
              [parsed.currentDate]: parsed.dailyScorecard,
            },
            currentDate: today,
            dailyScorecard: defaultState.dailyScorecard,
          };
        }
        return { ...parsed, history };
      }
    } catch (error) {
      console.warn('Error reading localStorage', error);
    }
    return defaultState;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn('Error setting localStorage', error);
    }
  }, [state]);

  const updateDailyScorecard = (updates: Partial<DailyScorecard>) => {
    setState((prev) => ({
      ...prev,
      dailyScorecard: { ...prev.dailyScorecard, ...updates }
    }));
  };

  const addSituationalLog = (log: Omit<SituationalLog, 'id' | 'timestamp'>) => {
    setState((prev) => ({
      ...prev,
      situationalLogs: [
        {
          ...log,
          id: crypto.randomUUID(),
          timestamp: new Date().toISOString(),
        },
        ...prev.situationalLogs
      ]
    }));
  };

  return {
    state,
    updateDailyScorecard,
    addSituationalLog
  };
}
