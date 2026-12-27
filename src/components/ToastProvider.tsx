'use client';

import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';

interface ToastState {
	id: number;
	message: string;
	tone: 'success' | 'info';
}

interface ToastContextValue {
	showToast: (message: string, tone?: 'success' | 'info') => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
	const [toast, setToast] = useState<ToastState | null>(null);
	const timerRef = useRef<number | null>(null);

	const showToast = useCallback((message: string, tone: 'success' | 'info' = 'success') => {
		if (timerRef.current) {
			window.clearTimeout(timerRef.current);
		}
		setToast({ id: Date.now(), message, tone });
		timerRef.current = window.setTimeout(() => {
			setToast(null);
		}, 2400);
	}, []);

	return (
		<ToastContext.Provider value={{ showToast }}>
			{children}
			<div
				aria-live="polite"
				className="no-print pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4"
			>
				<AnimatePresence mode="wait">
					{toast && (
						<motion.div
							key={toast.id}
							initial={{ opacity: 0, y: 14, scale: 0.96 }}
							animate={{ opacity: 1, y: 0, scale: 1 }}
							exit={{ opacity: 0, y: 10, scale: 0.96 }}
							transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
							className="ray-glass flex items-center gap-2.5 rounded-full border border-border-strong px-4 py-2 text-xs font-medium text-foreground shadow-2xl"
						>
							<span
								className={`flex h-5 w-5 items-center justify-center rounded-full ${
									toast.tone === 'success'
										? 'bg-emerald-500/15 text-emerald-500'
										: 'bg-accent-soft text-accent'
								}`}
							>
								{toast.tone === 'success' ? (
									<Check className="h-3 w-3" />
								) : (
									<Sparkles className="h-3 w-3" />
								)}
							</span>
							<span>{toast.message}</span>
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</ToastContext.Provider>
	);
}

export function useToast() {
	const context = useContext(ToastContext);
	if (!context) {
		throw new Error('useToast must be used within a ToastProvider');
	}
	return context;
}
