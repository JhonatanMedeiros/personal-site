'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Command, Menu, Moon, Sun, X } from 'lucide-react';
import { siteConfig, type Locale } from '@/data/site';
import { useTheme } from '@/components/ThemeProvider';
import { useLocale } from '@/components/LocaleProvider';
import { useToast } from '@/components/ToastProvider';
import { openCommandPalette } from '@/components/CommandPalette';

function LanguageSwitch({
	locale,
	onChange,
	ariaLabel,
}: {
	locale: Locale;
	onChange: (next: Locale) => void;
	ariaLabel: string;
}) {
	return (
		<div
			role="group"
			aria-label={ariaLabel}
			className="flex h-8 items-center rounded-lg border border-border bg-surface-muted/60 p-0.5 font-mono text-[11px]"
		>
			{(['en', 'pt'] as const).map((code) => {
				const active = locale === code;
				return (
					<button
						key={code}
						type="button"
						onClick={() => onChange(code)}
						aria-pressed={active}
						className={`cursor-pointer rounded-md px-2 py-0.5 uppercase transition-colors ${
							active
								? 'bg-surface-solid font-semibold text-foreground shadow-xs'
								: 'text-muted hover:text-foreground'
						}`}
					>
						{code}
					</button>
				);
			})}
		</div>
	);
}

export function Header() {
	const pathname = usePathname();
	const { theme, toggleTheme } = useTheme();
	const { locale, setLocale, t } = useLocale();
	const { showToast } = useToast();
	const [isOpen, setIsOpen] = useState(false);

	useEffect(() => {
		if (!isOpen) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setIsOpen(false);
		};
		document.body.style.overflow = 'hidden';
		window.addEventListener('keydown', onKeyDown);
		return () => {
			document.body.style.overflow = '';
			window.removeEventListener('keydown', onKeyDown);
		};
	}, [isOpen]);

	const handleLocaleChange = (next: Locale) => {
		if (next === locale) return;
		setLocale(next);
		showToast(next === 'pt' ? 'Idioma alterado para Português' : 'Switched to English', 'info');
	};

	const handleThemeToggle = () => {
		const nextTheme = theme === 'dark' ? 'light' : 'dark';
		toggleTheme();
		showToast(
			locale === 'en'
				? `Theme switched to ${nextTheme}`
				: `Tema alterado para ${nextTheme === 'dark' ? 'escuro' : 'claro'}`,
			'info'
		);
	};

	return (
		<>
			<header className="no-print fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-6">
				<div className="ray-glass mx-auto flex h-14 max-w-4xl items-center justify-between rounded-2xl border border-border-strong/80 px-3.5 sm:px-4">
					{/* Brand */}
					<Link
						href="/"
						className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-foreground"
					>
						<span className="relative flex h-7 w-7 items-center justify-center rounded-lg border border-accent/30 bg-accent-soft font-mono text-xs font-semibold tracking-tight text-accent transition-transform duration-200 group-hover:scale-105">
							{siteConfig.shortName}
						</span>
						<span className="hidden lg:inline">{siteConfig.name}</span>
					</Link>

					{/* Desktop navigation */}
					<nav
						aria-label={t.nav.ariaLabel}
						className="hidden items-center gap-0.5 md:flex"
					>
						{t.nav.items.map((item) => {
							const isActive =
								item.href === '/'
									? pathname === '/'
									: pathname?.startsWith(item.href);

							return (
								<Link
									key={item.id}
									href={item.href}
									className={`relative rounded-lg px-3 py-1.5 text-[13px] transition-colors ${
										isActive
											? 'font-medium text-foreground'
											: 'text-muted hover:text-foreground'
									}`}
								>
									{isActive && (
										<motion.span
											layoutId="nav-active-pill"
											transition={{
												type: 'spring',
												stiffness: 440,
												damping: 34,
											}}
											className="absolute inset-0 -z-10 rounded-lg border border-border bg-surface-muted"
										/>
									)}
									{item.name}
								</Link>
							);
						})}
					</nav>

					{/* Desktop controls */}
					<div className="hidden items-center gap-1.5 md:flex">
						<button
							type="button"
							onClick={openCommandPalette}
							aria-label={t.nav.openCommandPalette}
							title={t.nav.openCommandPalette}
							className="flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-border bg-surface-muted/60 px-2 font-mono text-[11px] text-muted transition-colors hover:border-border-strong hover:text-foreground"
						>
							<Command className="h-3 w-3" />
							<span>K</span>
						</button>

						<LanguageSwitch
							locale={locale}
							onChange={handleLocaleChange}
							ariaLabel={t.nav.toggleLanguage}
						/>

						<button
							type="button"
							onClick={handleThemeToggle}
							aria-label={t.nav.toggleTheme}
							className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface-muted/60 text-muted transition-colors hover:border-border-strong hover:text-foreground"
						>
							<Sun className="hidden h-3.5 w-3.5 dark:block" />
							<Moon className="block h-3.5 w-3.5 dark:hidden" />
						</button>
					</div>

					{/* Mobile controls */}
					<div className="flex items-center gap-1.5 md:hidden">
						<button
							type="button"
							onClick={openCommandPalette}
							aria-label={t.nav.openCommandPalette}
							className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface-muted/60 text-muted transition-colors hover:text-foreground"
						>
							<Command className="h-3.5 w-3.5" />
						</button>
						<LanguageSwitch
							locale={locale}
							onChange={handleLocaleChange}
							ariaLabel={t.nav.toggleLanguage}
						/>
						<button
							type="button"
							onClick={handleThemeToggle}
							aria-label={t.nav.toggleTheme}
							className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface-muted/60 text-muted transition-colors hover:text-foreground"
						>
							<Sun className="hidden h-3.5 w-3.5 dark:block" />
							<Moon className="block h-3.5 w-3.5 dark:hidden" />
						</button>
						<button
							type="button"
							onClick={() => setIsOpen((prev) => !prev)}
							aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
							aria-expanded={isOpen}
							className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface-muted/60 text-foreground transition-colors hover:border-border-strong"
						>
							{isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
						</button>
					</div>
				</div>
			</header>

			{/* Mobile drawer */}
			<AnimatePresence>
				{isOpen && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.2 }}
						className="no-print fixed inset-0 z-40 bg-black/55 backdrop-blur-sm md:hidden"
						onClick={() => setIsOpen(false)}
					>
						<motion.nav
							aria-label={t.nav.mobileAriaLabel}
							initial={{ opacity: 0, y: -12, scale: 0.98 }}
							animate={{ opacity: 1, y: 0, scale: 1 }}
							exit={{ opacity: 0, y: -12, scale: 0.98 }}
							transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
							onClick={(event) => event.stopPropagation()}
							className="ray-glass mx-4 mt-20 rounded-2xl border border-border-strong p-3 shadow-2xl"
						>
							<ul className="flex flex-col gap-1">
								{t.nav.items.map((item) => {
									const isActive =
										item.href === '/'
											? pathname === '/'
											: pathname?.startsWith(item.href);

									return (
										<li key={item.id}>
											<Link
												href={item.href}
												onClick={() => setIsOpen(false)}
												className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm transition-colors ${
													isActive
														? 'bg-surface-muted font-medium text-foreground'
														: 'text-muted hover:bg-surface-muted/60 hover:text-foreground'
												}`}
											>
												<span>{item.name}</span>
												{isActive && (
													<span className="h-1.5 w-1.5 rounded-full bg-accent" />
												)}
											</Link>
										</li>
									);
								})}
							</ul>

							<div className="mt-3 border-t border-border pt-3">
								<a
									href={siteConfig.cvByLocale[locale]}
									download
									onClick={() => setIsOpen(false)}
									className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
								>
									<span>{t.nav.downloadCvPdf}</span>
									<ArrowUpRight className="h-4 w-4" />
								</a>
							</div>
						</motion.nav>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}
