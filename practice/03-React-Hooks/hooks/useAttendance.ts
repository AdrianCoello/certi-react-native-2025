import { useCallback, useMemo, useState } from 'react';

const ATTENDANCE_KEY = 'attendance';
const ABSENCE_KEY = 'absence';

function getLocalStorage(key: string, defaultValue: number) {
  const value = localStorage.getItem(key);
  return value !== null ? Number(value) : defaultValue;
}

export function useAttendance() {
  const [attendance, setAttendance] = useState(() => getLocalStorage(ATTENDANCE_KEY, 0));
  const [absence, setAbsence] = useState(() => getLocalStorage(ABSENCE_KEY, 0));

  const increment = useCallback(() => {
    setAttendance((prev) => {
      const newValue = prev + 1;
      localStorage.setItem(ATTENDANCE_KEY, String(newValue));
      return newValue;
    });
  }, []);

  const decrement = useCallback(() => {
    setAbsence((prev) => {
      const newValue = prev + 1;
      localStorage.setItem(ABSENCE_KEY, String(newValue));
      return newValue;
    });
  }, []);

  const reset = useCallback(() => {
    setAttendance(0);
    setAbsence(0);
    localStorage.setItem(ATTENDANCE_KEY, '0');
    localStorage.setItem(ABSENCE_KEY, '0');
  }, []);

  const percentage = useMemo(() => {
    const total = attendance + absence;
    if (total === 0) return 0;
    return Math.round((attendance / total) * 100);
  }, [attendance, absence]);

  return { attendance, absence, increment, decrement, reset, percentage };
}
