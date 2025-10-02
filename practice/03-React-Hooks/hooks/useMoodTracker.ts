import { useCallback, useMemo, useState } from 'react';

export type Mood = 'feliz' | 'triste' | 'neutral' | 'estresado' | 'motivado' | string;

interface MoodEntry {
  date: string; 
  mood: Mood;
  value: number; 
}

const MOOD_KEY = 'mood-tracker-entries';

function getMoodEntries(): MoodEntry[] {
  const data = localStorage.getItem(MOOD_KEY);
  return data ? JSON.parse(data) : [];
}

function saveMoodEntries(entries: MoodEntry[]) {
  localStorage.setItem(MOOD_KEY, JSON.stringify(entries));
}

export function useMoodTracker() {
  const [entries, setEntries] = useState<MoodEntry[]>(getMoodEntries());

  const addMood = useCallback((mood: Mood, value: number) => {
    const today = new Date().toISOString().slice(0, 10);
    const newEntry: MoodEntry = { date: today, mood, value };
    const updated = [
      ...entries.filter((e: MoodEntry) => e.date !== today),
      newEntry
    ];
    setEntries(updated);
    saveMoodEntries(updated);
  }, [entries]);

  const weeklyAverage = useMemo(() => {
    const now = new Date();
    const weekAgo = new Date(now);
    weekAgo.setDate(now.getDate() - 6);
    const weekEntries = entries.filter((e: MoodEntry) => {
      const entryDate = new Date(e.date);
      return entryDate >= weekAgo && entryDate <= now;
    });
    if (weekEntries.length === 0) return 0;
    const sum = weekEntries.reduce((acc: number, e: MoodEntry) => acc + e.value, 0);
    return sum / weekEntries.length;
  }, [entries]);

  return { entries, addMood, weeklyAverage };
}
