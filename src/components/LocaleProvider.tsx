'use client';

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { DEFAULT_LOCALE, dictionaries, siteConfig, type Dictionary, type Locale } from '@/data/site';
import { getArticleBySlug } from '@/data/articles';

interface LocaleContextValue {
	locale: Locale;
	t: Dictionary;
	setLocale: (locale: Locale) => void;
	toggleLocale: () => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

const STORAGE_KEY = 'locale';
const listeners = new Set<() => void>();

function emitChange() {
	for (const listener of listeners) {
		listener();
	}
}

function subscribe(callback: () => void) {
	listeners.add(callback);
	return () => {
		listeners.delete(callback);
	};
}

function readStoredLocale(): Locale {
	if (typeof window === 'undefined') {
		return DEFAULT_LOCALE;
	}
	try {
		const saved = window.localStorage.getItem(STORAGE_KEY);
		if (saved === 'en' || saved === 'pt') {
			return saved;
		}
	} catch {
		// Ignore storage access restrictions
	}
	return DEFAULT_LOCALE;
}

function getServerSnapshot(): Locale {
	return DEFAULT_LOCALE;
}

function persistLocale(next: Locale) {
	try {
		window.localStorage.setItem(STORAGE_KEY, next);
	} catch {
		// Ignore storage access restrictions
	}
	emitChange();
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
	const pathname = usePathname();
	const locale = useSyncExternalStore(subscribe, readStoredLocale, getServerSnapshot);
	const t = dictionaries[locale];

	useEffect(() => {
		document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';

		if (pathname === '/') {
			document.title = t.meta.homeTitle;
		} else if (pathname === '/about') {
			document.title = t.meta.aboutTitle;
		} else if (pathname === '/projects') {
			document.title = t.meta.projectsTitle;
		} else if (pathname === '/writing') {
			document.title = t.meta.writingTitle;
		} else if (pathname?.startsWith('/writing/')) {
			const slug = pathname.replace('/writing/', '');
			const article = getArticleBySlug(slug);
			if (article) {
				document.title = `${article.content[locale].title} | ${siteConfig.fullName}`;
			}
		} else if (pathname === '/resume') {
			document.title = t.meta.resumeTitle;
		}
	}, [locale, pathname, t.meta]);

	useEffect(() => {
		const onStorage = (event: StorageEvent) => {
			if (event.key === STORAGE_KEY) {
				emitChange();
			}
		};
		window.addEventListener('storage', onStorage);
		return () => window.removeEventListener('storage', onStorage);
	}, []);

	const setLocale = useCallback((next: Locale) => {
		persistLocale(next);
	}, []);

	const toggleLocale = useCallback(() => {
		persistLocale(readStoredLocale() === 'en' ? 'pt' : 'en');
	}, []);

	return (
		<LocaleContext.Provider value={{ locale, t, setLocale, toggleLocale }}>
			{children}
		</LocaleContext.Provider>
	);
}

export function useLocale() {
	const context = useContext(LocaleContext);
	if (!context) {
		throw new Error('useLocale must be used within a LocaleProvider');
	}
	return context;
}
