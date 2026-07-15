import type { Language } from '$lib/types';

export const title = 'Sol Electronics';
export const description = 'Blog of electronics and learning';
export const url =
	process.env.NODE_ENV === 'development' ? 'http://localhost:3001/' : 'http://solelectronics.nl/';
export const defaultLang: Language = 'en';
