export default function TimerDisplay({ seconds }) {
  // MM:SS — производное значение: строку собираем при рендере из числа
  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return <p className="timer">{mm}:{ss}</p>;
}
