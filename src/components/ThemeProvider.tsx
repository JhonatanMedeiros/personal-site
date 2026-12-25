'use client';

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextValue {
	theme: Theme;
	toggleTheme: () => void;
	setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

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

function getSnapshot(): Theme {
	if (typeof document === 'undefined') {
		return 'dark';
	}
	return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function getServerSnapshot(): Theme {
	return 'dark';
}

function applyTheme(next: Theme) {
	const root = document.documentElement;
	if (next === 'dark') {
		root.classList.add('dark');
	} else {
		root.classList.remove('dark');
	}
	try {
		localStorage.setItem('theme', next);
	} catch {
		// Ignore storage access restrictions
	}
	emitChange();
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
	const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

	useEffect(() => {
		const onStorage = (event: StorageEvent) => {
			if (event.key === 'theme' && (event.newValue === 'light' || event.newValue === 'dark')) {
				applyTheme(event.newValue);
			}
		};
		window.addEventListener('storage', onStorage);
		return () => window.removeEventListener('storage', onStorage);
	}, []);

	const setTheme = useCallback((next: Theme) => {
		applyTheme(next);
	}, []);

	const toggleTheme = useCallback(() => {
		applyTheme(getSnapshot() === 'dark' ? 'light' : 'dark');
	}, []);

	return (
		<ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
			{children}
		</ThemeContext.Provider>
	);
}

export function useTheme() {
	const context = useContext(ThemeContext);
	if (!context) {
		throw new Error('useTheme must be used within a ThemeProvider');
	}
	return context;
}
