import { eu } from './eu';
import { es } from './es';

export type Language = 'eu' | 'es';
export type Translations = typeof eu;

export const translations: Record<Language, Translations> = { eu, es };
