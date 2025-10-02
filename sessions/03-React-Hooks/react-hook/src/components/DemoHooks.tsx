import React from 'react';
import { useAttendance } from '../../../../practice/03-React-Hooks/hooks/useAttendance';
import { useMoodTracker, Mood } from '../../../../practice/03-React-Hooks/hooks/useMoodTracker';

const moodOptions: { label: string; value: Mood; score: number }[] = [
  { label: 'Feliz', value: 'feliz', score: 5 },
  { label: 'Motivado', value: 'motivado', score: 4 },
  { label: 'Neutral', value: 'neutral', score: 3 },
  { label: 'Triste', value: 'triste', score: 2 },
  { label: 'Estresado', value: 'estresado', score: 1 },
];

export default function DemoHooks() {
  // Attendance
  const { attendance, absence, increment, decrement, reset, percentage } = useAttendance();

  // Mood Tracker
  const { entries, addMood, weeklyAverage } = useMoodTracker();
  const [selectedMood, setSelectedMood] = React.useState(moodOptions[0]);

  return (
    <div style={{ padding: 24, maxWidth: 400, margin: '0 auto' }}>
      <h2>Demo useAttendance</h2>
      <div>
        <p>Asistencias: {attendance}</p>
        <p>Inasistencias: {absence}</p>
        <p>Porcentaje de asistencia: {percentage}%</p>
        <button onClick={increment}>+ Asistencia</button>
        <button onClick={decrement}>+ Inasistencia</button>
        <button onClick={reset}>Reset</button>
      </div>
      <hr />
      <h2>Demo useMoodTracker</h2>
      <div>
        <select
          value={selectedMood.value}
          onChange={e => {
            const mood = moodOptions.find(m => m.value === e.target.value)!;
            setSelectedMood(mood);
          }}
        >
          {moodOptions.map(m => (
            <option key={m.value} value={m.value}>{m.label}</option>
          ))}
        </select>
        <button onClick={() => addMood(selectedMood.value, selectedMood.score)}>
          Registrar estado de ánimo
        </button>
        <p>Promedio semanal: {weeklyAverage.toFixed(2)}</p>
        <ul>
          {entries.slice(-7).map((entry, idx) => (
            <li key={idx}>
              {entry.date}: {entry.mood} ({entry.value})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
