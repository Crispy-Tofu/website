import { dev } from '$app/environment';
import type { Language } from '$lib/types';

export const title = 'Sol Electronics';
export const description = 'Blog of electronics and learning';
export const url = dev ? 'http://localhost:5173/' : 'http://solelectronics.nl/';
export const defaultLang: Language = 'en';
