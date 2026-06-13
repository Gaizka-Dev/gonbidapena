import { useState, useEffect } from 'react';
import { type Language, translations } from '../i18n';

interface Props {
  targetDate: Date;
  lang: Language;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcTimeLeft(target: Date): TimeLeft | null {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function Countdown({ targetDate, lang }: Props) {
  const t = translations[lang].countdown;
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(() => calcTimeLeft(targetDate));

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calcTimeLeft(targetDate)), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (!timeLeft) {
    return (
      <p className="font-bangers text-5xl text-yellow-400 animate-bounce-slow">
        {t.eventStarted}
      </p>
    );
  }

  const units = [
    { value: timeLeft.days, label: t.days },
    { value: timeLeft.hours, label: t.hours },
    { value: timeLeft.minutes, label: t.minutes },
    { value: timeLeft.seconds, label: t.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-3 md:gap-5">
      {units.map(({ value, label }) => (
        <div
          key={label}
          className="bg-zinc-800 rounded-2xl p-4 md:p-6 flex flex-col items-center gap-1 border border-zinc-700"
        >
          <span className="font-bangers text-4xl md:text-6xl text-white leading-none tabular-nums">
            {String(value).padStart(2, '0')}
          </span>
          <span className="text-zinc-500 text-xs uppercase tracking-widest font-inter">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
