import { useState } from 'react';
import confetti from 'canvas-confetti';
import { type Language, translations } from '../i18n';
import { config } from '../config';
import { LanguageToggle } from './LanguageToggle';

interface Props {
  lang: Language;
  onLangChange: (lang: Language) => void;
  onEnter: () => void;
}

const COLORS = ['#8b5cf6', '#fb923c', '#facc15', '#ec4899', '#06b6d4', '#f43f5e'];

function launchFireworks() {
  // Burst inicial grande
  confetti({
    particleCount: 200,
    spread: 120,
    origin: { x: 0.5, y: 0.55 },
    colors: COLORS,
    startVelocity: 50,
    ticks: 250,
  });

  // Ráfagas laterales + aleatorias durante 3s
  const end = Date.now() + 3000;
  const interval = setInterval(() => {
    if (Date.now() > end) {
      clearInterval(interval);
      return;
    }
    confetti({
      particleCount: 45,
      angle: 60,
      spread: 65,
      origin: { x: 0, y: 0.65 },
      colors: COLORS,
    });
    confetti({
      particleCount: 45,
      angle: 120,
      spread: 65,
      origin: { x: 1, y: 0.65 },
      colors: COLORS,
    });
    confetti({
      particleCount: 55,
      spread: 360,
      startVelocity: 28,
      origin: { x: Math.random(), y: Math.random() * 0.45 },
      colors: COLORS,
      ticks: 150,
    });
  }, 450);
}

export function LandingScreen({ lang, onLangChange, onEnter }: Props) {
  const t = translations[lang];
  const [clicked, setClicked] = useState(false);
  const [fading, setFading] = useState(false);

  const handleOpen = () => {
    if (clicked) return;
    setClicked(true);
    launchFireworks();
    setTimeout(() => setFading(true), 2200);
    setTimeout(() => onEnter(), 3100);
  };

  return (
    <div
      className={`relative min-h-screen bg-zinc-900 flex flex-col items-center justify-center px-4 transition-opacity duration-700 ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Toggle de idioma arriba a la derecha */}
      <div className="absolute top-4 right-4">
        <LanguageToggle lang={lang} onChange={onLangChange} disabled={clicked} />
      </div>

      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <span className="absolute top-10 left-8 text-7xl opacity-[0.07] rotate-12">🛹</span>
        <span className="absolute top-28 right-14 text-5xl opacity-[0.07] -rotate-12">⭐</span>
        <span className="absolute bottom-24 left-14 text-6xl opacity-[0.07] rotate-45">🛴</span>
        <span className="absolute bottom-16 right-10 text-8xl opacity-[0.07] -rotate-6">🛹</span>
        <span className="absolute top-1/2 left-6 text-4xl opacity-[0.07] rotate-12">✨</span>
        <span className="absolute top-16 right-1/3 text-5xl opacity-[0.07] rotate-6">🌟</span>
        <span className="absolute bottom-1/3 right-6 text-5xl opacity-[0.07] -rotate-12">⚡</span>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 text-center max-w-lg w-full">
        {/* Nombre */}
        <p className="text-violet-400 font-inter font-semibold text-base tracking-[0.25em] uppercase">
          {config.childName}
        </p>

        {/* Número grande */}
        <h1 className="font-bangers text-[9rem] md:text-[12rem] text-white leading-none tracking-wide -my-4">
          10
        </h1>

        {/* Skate emoji animado */}
        <div
          className={`text-7xl transition-all duration-300 ${
            clicked ? 'animate-spin' : 'animate-bounce-slow'
          }`}
          style={clicked ? { animationDuration: '0.4s' } : {}}
        >
          🛹
        </div>

        {/* Botón principal */}
        <button
          onClick={handleOpen}
          disabled={clicked}
          className={`
            relative px-10 py-5 rounded-2xl font-bangers text-3xl tracking-wider transition-all duration-300
            ${clicked
              ? 'bg-violet-700 text-white/80 cursor-default scale-95'
              : 'bg-gradient-to-r from-violet-600 to-orange-500 text-white hover:scale-105 hover:shadow-2xl hover:shadow-violet-500/25 active:scale-95'
            }
          `}
        >
          {clicked
            ? (lang === 'eu' ? 'Irekitzen... 🎉' : 'Abriendo... 🎉')
            : t.openInvitation + ' 🛹'}
        </button>

        <p className="text-zinc-600 text-sm font-inter">
          {lang === 'eu' ? 'Prentsa eta deskubritu!' : '¡Pulsa y descúbrelo!'}
        </p>
      </div>
    </div>
  );
}
