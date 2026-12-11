import React, { createContext, useContext, useEffect, useState } from 'react';
import { getPreference, initializeStore, setPreference } from '../db/store';
import { palette } from '../constants/theme';

type Settings = { highContrast: boolean; dataSaver: boolean; ready: boolean;
  problem: string | null; change: (key: 'highContrast' | 'dataSaver', value: boolean) => Promise<void>;
  retry: () => void };
const Context = createContext<Settings | null>(null);
export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [highContrast, setHighContrast] = useState(false);
  const [dataSaver, setDataSaver] = useState(false);
  const [ready, setReady] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    setProblem(null);
    initializeStore().then(async () => {
      const [contrast, saver] = await Promise.all([getPreference('highContrast'), getPreference('dataSaver')]);
      if (active) { setHighContrast(contrast === 'true'); setDataSaver(saver === 'true'); setReady(true); }
    }).catch(() => { if (active) setProblem('Could not open your saved data. Try again.'); });
    return () => { active = false; };
  }, [attempt]);
  async function change(key: 'highContrast' | 'dataSaver', value: boolean) {
    try {
      await setPreference(key, String(value));
      if (key === 'highContrast') setHighContrast(value); else setDataSaver(value);
      setProblem(null);
    } catch { setProblem('Setting could not be saved. Try again.'); }
  }
  return <Context.Provider value={{ highContrast, dataSaver, ready, problem, change,
    retry: () => setAttempt(n => n + 1) }}>{children}</Context.Provider>;
}
export function useSettings() {
  const context = useContext(Context);
  if (!context) throw new Error('SettingsProvider missing');
  return { ...context, colors: palette(context.highContrast) };
}
