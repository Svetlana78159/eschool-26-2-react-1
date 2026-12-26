import { useEffect, useState } from 'react';
import TimerDisplay from './TimerDisplay.jsx';
import TimerControls from './TimerControls.jsx';

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
      // Updater: читаем актуальное значение, перемотка во время отсчета не теряется
      setSeconds((s) => s + 1);
    }, 1000);

    // Cleanup: без него каждый старт/стоп оставлял бы интервал, и таймер ускорялся бы
    return () => clearInterval(id);
  }, [isRunning]);

  const toggle = () => setIsRunning((running) => !running);
  const back = () => setSeconds((s) => Math.max(0, s - 5));
  const forward = () => setSeconds((s) => s + 5);
  const reset = () => setSeconds(0);

  return (
    <section className="block">
      <h2>Таймер</h2>
      <TimerDisplay seconds={seconds} />
      <TimerControls isRunning={isRunning} onToggle={toggle} onBack={back} onForward={forward} onReset={reset} />
    </section>
  );
}