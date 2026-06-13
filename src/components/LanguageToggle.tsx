import { type Language } from '../i18n';

interface Props {
  lang: Language;
  onChange: (lang: Language) => void;
  disabled?: boolean;
}

export function LanguageToggle({ lang, onChange, disabled }: Props) {
  return (
    <div className="flex gap-1 bg-zinc-800/80 backdrop-blur-sm rounded-full p-1 border border-zinc-700">
      {(['eu', 'es'] as const).map((l) => (
        <button
          key={l}
          onClick={() => !disabled && onChange(l)}
          disabled={disabled}
          className={`px-3 py-1 rounded-full text-sm font-semibold font-inter transition-all duration-200 ${
            lang === l
              ? 'bg-violet-600 text-white shadow'
              : 'text-zinc-400 hover:text-white disabled:cursor-default'
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
