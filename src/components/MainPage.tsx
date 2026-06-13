import { type Language, translations } from '../i18n';
import { config } from '../config';
import { Countdown } from './Countdown';
import { GoogleMapEmbed } from './GoogleMapEmbed';
import { LanguageToggle } from './LanguageToggle';
import { ProgramSection } from './ProgramSection';

interface Props {
  lang: Language;
  onLangChange: (lang: Language) => void;
}

function formatDate(date: Date, lang: Language): string {
  return date.toLocaleDateString(lang === 'eu' ? 'eu' : 'es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function formatTime(date: Date, lang: Language): string {
  return date.toLocaleTimeString(lang === 'eu' ? 'eu' : 'es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function MainPage({ lang, onLangChange }: Props) {
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-zinc-900 text-white font-inter animate-fade-in">
      {/* Toggle idioma fijo arriba a la derecha */}
      <div className="fixed top-4 right-4 z-50">
        <LanguageToggle lang={lang} onChange={onLangChange} />
      </div>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-24 text-center">
        {/* Franja de color en el top */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-600 via-pink-500 to-orange-400" />

        {/* Fondo con gradiente sutil */}
        <div className="absolute inset-0 bg-gradient-to-b from-violet-950/20 to-transparent pointer-events-none" />

        {/* Emojis decorativos de fondo */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
          <span className="absolute top-14 left-8 text-6xl opacity-[0.06] rotate-12 animate-bounce-slow">🛹</span>
          <span className="absolute top-24 right-12 text-5xl opacity-[0.06] -rotate-12">⭐</span>
          <span className="absolute bottom-32 left-16 text-5xl opacity-[0.06] rotate-45">🛴</span>
          <span className="absolute bottom-14 right-8 text-7xl opacity-[0.06] -rotate-6">🛹</span>
        </div>

        <div className="relative z-10 space-y-5 max-w-2xl">
          <div className="text-6xl mb-2">🛹</div>

          <h1 className="font-bangers text-5xl md:text-7xl leading-tight tracking-wide">
            <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
              {t.hero.title(config.childName)}
            </span>
          </h1>

          <p className="font-bangers text-4xl md:text-5xl text-yellow-400 tracking-wide">
            {t.hero.subtitle}
          </p>

          <p className="text-zinc-300 text-lg max-w-md mx-auto leading-relaxed">
            {t.hero.tagline}
          </p>

          {/* Flecha de scroll */}
          <div className="pt-10 animate-bounce-slow">
            <svg className="w-6 h-6 mx-auto text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </section>

      {/* ── CUENTA ATRÁS ─────────────────────────────────── */}
      <section className="px-4 py-16 bg-zinc-950">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="font-bangers text-4xl text-violet-400 mb-10 tracking-wide">
            {t.countdown.title}
          </h2>
          <Countdown targetDate={config.eventDate} lang={lang} />
        </div>
      </section>

      {/* ── FECHA Y HORA ─────────────────────────────────── */}
      <section className="px-4 py-16 bg-zinc-900">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-bangers text-4xl text-center text-orange-400 mb-10 tracking-wide">
            {t.when.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-zinc-800 rounded-2xl p-8 flex flex-col items-center gap-3 border border-zinc-700">
              <span className="text-4xl">📅</span>
              <p className="text-zinc-500 text-xs uppercase tracking-widest">{t.when.date}</p>
              <p className="text-white font-semibold text-center capitalize leading-snug">
                {formatDate(config.eventDate, lang)}
              </p>
            </div>
            <div className="bg-zinc-800 rounded-2xl p-8 flex flex-col items-center gap-3 border border-zinc-700">
              <span className="text-4xl">🕐</span>
              <p className="text-zinc-500 text-xs uppercase tracking-widest">{t.when.time}</p>
              <p className="font-bangers text-5xl text-white">
                {formatTime(config.eventDate, lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROGRAMA ─────────────────────────────────────── */}
      <section className="px-4 py-16 bg-zinc-950">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-bangers text-4xl text-center text-yellow-400 mb-10 tracking-wide">
            {t.program.title}
          </h2>
          <ProgramSection items={t.program.items} />
        </div>
      </section>

      {/* ── UBICACIÓN ────────────────────────────────────── */}
      <section className="px-4 py-16 bg-zinc-900">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-bangers text-4xl text-center text-violet-400 mb-10 tracking-wide">
            {t.location.title}
          </h2>
          <GoogleMapEmbed
            lat={config.location.lat}
            lng={config.location.lng}
            zoom={config.location.zoom}
            name={config.location.name}
            address={config.location.address}
            openMapsLabel={t.location.openInMaps}
          />
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────── */}
      <footer className="px-4 py-14 bg-zinc-950 text-center border-t border-zinc-800">
        <p className="font-bangers text-3xl text-zinc-300 tracking-wide">{t.footer}</p>
        <div className="flex justify-center gap-4 mt-5 text-3xl">
          <span>🛹</span>
          <span>🎉</span>
          <span>🍕</span>
          <span>🎂</span>
          <span>🛴</span>
        </div>
        <p className="text-zinc-700 text-xs mt-8 font-inter">
          {config.childName} · {config.eventDate.getFullYear()}
        </p>
      </footer>
    </div>
  );
}
