import es from './es';
import it from './it';
import en from './en';

/** Supported languages, in the order they appear in the language picker. */
export const languages = {
	es: 'Español',
	it: 'Italiano',
	en: 'English',
} as const;

export type Lang = keyof typeof languages;

/** Served without a URL prefix (`/services`); the others are prefixed (`/it/services`). */
export const defaultLang: Lang = 'es';

export const locales = Object.keys(languages) as Lang[];

const dictionaries = { es, it, en };

export function useTranslations(lang: Lang) {
	return dictionaries[lang];
}

const isPrefixedLang = (segment: string | undefined): segment is Lang =>
	!!segment && segment !== defaultLang && segment in languages;

/** Language of the page at `url`, derived from its path prefix. */
export function getLang(url: URL): Lang {
	const segment = url.pathname.split('/')[1];
	return isPrefixedLang(segment) ? segment : defaultLang;
}

/** `/it/services` → `/services`, `/it/` → `/`. */
export function stripLang(pathname: string): string {
	const [, first, ...rest] = pathname.split('/');
	if (!isPrefixedLang(first)) return pathname;
	return `/${rest.join('/')}`;
}

/** Localize a language-neutral path: `/services` → `/it/services`. */
export function localizePath(path: string, lang: Lang): string {
	if (lang === defaultLang) return path;
	return path === '/' ? `/${lang}/` : `/${lang}${path}`;
}

/** `getStaticPaths` for pages under `src/pages/[...lang]/`: one page per language. */
export function langStaticPaths() {
	return locales.map((lang) => ({
		params: { lang: lang === defaultLang ? undefined : lang },
	}));
}
