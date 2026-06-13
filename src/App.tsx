import { useState } from 'react';
import { LandingScreen } from './components/LandingScreen';
import { MainPage } from './components/MainPage';
import { type Language } from './i18n';

export default function App() {
  const [screen, setScreen] = useState<'landing' | 'main'>('landing');
  const [lang, setLang] = useState<Language>('eu');

  return screen === 'landing' ? (
    <LandingScreen lang={lang} onLangChange={setLang} onEnter={() => setScreen('main')} />
  ) : (
    <MainPage lang={lang} onLangChange={setLang} />
  );
}
