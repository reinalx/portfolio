import es from './es.json';
import en from './en.json';

export const dictionaries = { es, en } as const;
export type Lang = keyof typeof dictionaries;
export type Dict = typeof es;

export const defaultLang: Lang = 'es';

/** Diccionario del idioma por defecto (usado para renderizar el HTML inicial). */
export const t: Dict = dictionaries[defaultLang];
