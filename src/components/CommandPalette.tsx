'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
	ArrowUpRight,
	BookOpen,
	Briefcase,
	Copy,
	Download,
	FileText,
	FolderGit2,
	Home,
	Languages,
	Moon,
	Search,
	Sun,
	User,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/Icons';
import { useLocale } from '@/components/LocaleProvider';
import { useTheme } from '@/components/ThemeProvider';
import { useToast } from '@/components/ToastProvider';
import { siteConfig } from '@/data/site';

interface CommandItem {
	id: string;
	group: 'navigation' | 'actions' | 'links';
	label: string;
	hint?: string;
	shortcut?: string[];
	keywords?: string;
	accentClass: string;
	icon: React.ReactNode;
	onSelect: () => void;
}

export function openCommandPalette() {
	window.dispatchEvent(new CustomEvent('open-command-palette'));
}

export function CommandPalette() {
	const router = useRouter();
	const { locale, toggleLocale, t } = useLocale();
	const { theme, toggleTheme } = useTheme();
	const { showToast } = useToast();
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState('');
	const [activeIndex, setActiveIndex] = useState(0);
	const inputRef = useRef<HTMLInputElement>(null);

	const close = useCallback(() => {
		setOpen(false);
		setQuery('');
		setActiveIndex(0);
	}, []);

	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
				event.preventDefault();
				setOpen((prev) => {
					if (prev) {
						setQuery('');
						setActiveIndex(0);
					}
					return !prev;
				});
			}
		};

		const onCustomOpen = () => {
			setOpen(true);
		};

		window.addEventListener('keydown', onKeyDown);
		window.addEventListener('open-command-palette', onCustomOpen);
		return () => {
			window.removeEventListener('keydown', onKeyDown);
			window.removeEventListener('open-command-palette', onCustomOpen);
		};
	}, []);

	useEffect(() => {
		if (!open) return;
		document.body.style.overflow = 'hidden';
		const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
		return () => {
			document.body.style.overflow = '';
			window.cancelAnimationFrame(frame);
		};
	}, [open]);

	const items = useMemo<CommandItem[]>(() => {
		const navMeta = {
			home: {
				icon: <Home className="h-3.5 w-3.5" />,
				accent: 'bg-[#FF6363]/15 text-[#FF6363] border-[#FF6363]/25',
			},
			about: {
				icon: <User className="h-3.5 w-3.5" />,
				accent: 'bg-sky-500/15 text-sky-400 border-sky-500/25',
			},
			projects: {
				icon: <FolderGit2 className="h-3.5 w-3.5" />,
				accent: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/25',
			},
			writing: {
				icon: <BookOpen className="h-3.5 w-3.5" />,
				accent: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
			},
			resume: {
				icon: <FileText className="h-3.5 w-3.5" />,
				accent: 'bg-violet-500/15 text-violet-400 border-violet-500/25',
			},
		};

		const navCommands: CommandItem[] = t.nav.items.map((item) => ({
			id: `nav-${item.id}`,
			group: 'navigation',
			label: item.name,
			hint: item.href,
			keywords: `${item.name} ${item.id} ${item.href}`,
			accentClass: navMeta[item.id].accent,
			icon: navMeta[item.id].icon,
			onSelect: () => {
				router.push(item.href);
				close();
			},
		}));

		const actionCommands: CommandItem[] = [
			{
				id: 'action-copy-email',
				group: 'actions',
				label: t.command.copyEmail,
				hint: siteConfig.email,
				keywords: 'email mail contact contato copiar copy',
				accentClass: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/25',
				icon: <Copy className="h-3.5 w-3.5" />,
				onSelect: async () => {
					try {
						await navigator.clipboard.writeText(siteConfig.email);
						showToast(t.command.copiedEmail);
					} catch {
						window.location.href = `mailto:${siteConfig.email}`;
					}
					close();
				},
			},
			{
				id: 'action-download-cv',
				group: 'actions',
				label: t.command.downloadCv,
				hint: siteConfig.cvByLocale[locale],
				keywords: 'cv resume pdf download baixar curriculo',
				accentClass: 'bg-[#FF6363]/15 text-[#FF6363] border-[#FF6363]/25',
				icon: <Download className="h-3.5 w-3.5" />,
				onSelect: () => {
					const link = document.createElement('a');
					link.href = siteConfig.cvByLocale[locale];
					link.download = '';
					document.body.appendChild(link);
					link.click();
					link.remove();
					showToast(
						locale === 'en' ? 'Downloading English CV (PDF)' : 'Baixando currículo (PDF)'
					);
					close();
				},
			},
			{
				id: 'action-toggle-theme',
				group: 'actions',
				label: t.command.toggleTheme,
				keywords: 'theme dark light tema escuro claro',
				accentClass: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
				icon: (
					<>
						<Sun className="hidden h-3.5 w-3.5 dark:block" />
						<Moon className="block h-3.5 w-3.5 dark:hidden" />
					</>
				),
				onSelect: () => {
					const next = theme === 'dark' ? 'light' : 'dark';
					toggleTheme();
					showToast(
						locale === 'en'
							? `Theme switched to ${next}`
							: `Tema alterado para ${next === 'dark' ? 'escuro' : 'claro'}`,
						'info'
					);
					close();
				},
			},
			{
				id: 'action-toggle-locale',
				group: 'actions',
				label: t.command.switchLanguage,
				shortcut: [locale === 'en' ? 'PT' : 'EN'],
				keywords: 'language idioma english portugues en pt',
				accentClass: 'bg-sky-500/15 text-sky-400 border-sky-500/25',
				icon: <Languages className="h-3.5 w-3.5" />,
				onSelect: () => {
					const next = locale === 'en' ? 'pt' : 'en';
					toggleLocale();
					showToast(
						next === 'pt' ? 'Idioma alterado para Português' : 'Switched to English',
						'info'
					);
					close();
				},
			},
		];

		const linkCommands: CommandItem[] = [
			{
				id: 'link-github',
				group: 'links',
				label: 'GitHub',
				hint: '@JhonatanMedeiros',
				keywords: 'github code repos open source',
				accentClass: 'bg-zinc-500/15 text-foreground border-border-strong',
				icon: <GitHubIcon className="h-3.5 w-3.5" />,
				onSelect: () => {
					window.open(siteConfig.social.github, '_blank', 'noopener,noreferrer');
					close();
				},
			},
			{
				id: 'link-linkedin',
				group: 'links',
				label: 'LinkedIn',
				hint: 'jhonatan-hardt-de-medeiros',
				keywords: 'linkedin career profile',
				accentClass: 'bg-sky-500/15 text-sky-400 border-sky-500/25',
				icon: <LinkedInIcon className="h-3.5 w-3.5" />,
				onSelect: () => {
					window.open(siteConfig.social.linkedin, '_blank', 'noopener,noreferrer');
					close();
				},
			},
			{
				id: 'link-meli',
				group: 'links',
				label: 'Mercado Livre — Lego Platform',
				hint: '/projects',
				keywords: 'mercado livre meli lego warehouse',
				accentClass: 'bg-[#FF6363]/15 text-[#FF6363] border-[#FF6363]/25',
				icon: <Briefcase className="h-3.5 w-3.5" />,
				onSelect: () => {
					router.push('/projects');
					close();
				},
			},
		];

		return [...navCommands, ...actionCommands, ...linkCommands];
	}, [close, locale, router, showToast, t, theme, toggleLocale, toggleTheme]);

	const filtered = useMemo(() => {
		const trimmed = query.trim().toLowerCase();
		if (!trimmed) return items;
		return items.filter(
			(item) =>
				item.label.toLowerCase().includes(trimmed) ||
				(item.hint && item.hint.toLowerCase().includes(trimmed)) ||
				(item.keywords && item.keywords.toLowerCase().includes(trimmed))
		);
	}, [items, query]);

	const safeActiveIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

	const handleKeyDown = (event: React.KeyboardEvent) => {
		if (event.key === 'Escape') {
			event.preventDefault();
			close();
		} else if (event.key === 'ArrowDown') {
			event.preventDefault();
			if (filtered.length > 0) {
				setActiveIndex((safeActiveIndex + 1) % filtered.length);
			}
		} else if (event.key === 'ArrowUp') {
			event.preventDefault();
			if (filtered.length > 0) {
				setActiveIndex((safeActiveIndex - 1 + filtered.length) % filtered.length);
			}
		} else if (event.key === 'Enter' && filtered[safeActiveIndex]) {
			event.preventDefault();
			filtered[safeActiveIndex].onSelect();
		}
	};

	const groups: Array<{ key: CommandItem['group']; title: string }> = [
		{ key: 'navigation', title: t.command.navigationGroup },
		{ key: 'actions', title: t.command.actionsGroup },
		{ key: 'links', title: t.command.linksGroup },
	];

	return (
		<AnimatePresence>
			{open && (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.16 }}
					onClick={close}
					className="no-print fixed inset-0 z-[60] flex items-start justify-center bg-black/60 px-4 pt-[13vh] backdrop-blur-md"
				>
					<motion.div
						role="dialog"
						aria-modal="true"
						aria-label={t.nav.openCommandPalette}
						initial={{ opacity: 0, scale: 0.96, y: -10 }}
						animate={{ opacity: 1, scale: 1, y: 0 }}
						exit={{ opacity: 0, scale: 0.96, y: -10 }}
						transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
						onClick={(event) => event.stopPropagation()}
						onKeyDown={handleKeyDown}
						className="ray-glass w-full max-w-xl overflow-hidden rounded-2xl border border-border-strong shadow-2xl"
					>
						{/* Top input */}
						<div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
							<Search className="h-4 w-4 shrink-0 text-accent" />
							<input
								ref={inputRef}
								type="text"
								value={query}
								onChange={(event) => {
									setQuery(event.target.value);
									setActiveIndex(0);
								}}
								placeholder={t.command.placeholder}
								className="w-full bg-transparent text-sm text-foreground placeholder:text-subtle focus:outline-none"
							/>
							<kbd className="ray-kbd">ESC</kbd>
						</div>

						{/* Results */}
						<div className="ray-scroll max-h-[360px] overflow-y-auto p-2">
							{filtered.length === 0 ? (
								<p className="py-10 text-center text-sm text-muted">{t.command.empty}</p>
							) : (
								groups.map((group) => {
									const groupItems = filtered.filter((item) => item.group === group.key);
									if (groupItems.length === 0) return null;

									return (
										<div key={group.key} className="mb-2 last:mb-0">
											<p className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-subtle">
												{group.title}
											</p>
											<ul className="space-y-0.5">
												{groupItems.map((item) => {
													const globalIndex = filtered.indexOf(item);
													const isSelected = globalIndex === safeActiveIndex;

													return (
														<li key={item.id}>
															<button
																type="button"
																onMouseEnter={() => setActiveIndex(globalIndex)}
																onClick={item.onSelect}
																className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left text-sm transition-colors ${
																	isSelected
																		? 'bg-surface-muted text-foreground'
																		: 'text-muted hover:text-foreground'
																}`}
															>
																<span className="flex items-center gap-2.5">
																	<span
																		className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${item.accentClass}`}
																	>
																		{item.icon}
																	</span>
																	<span className="font-medium">{item.label}</span>
																</span>

																{item.shortcut ? (
																	<span className="flex items-center gap-1">
																		{item.shortcut.map((key) => (
																			<kbd key={key} className="ray-kbd">
																				{key}
																			</kbd>
																		))}
																	</span>
																) : (
																	item.hint && (
																		<span className="flex items-center gap-1 font-mono text-[11px] text-subtle">
																			<span className="max-w-[170px] truncate">
																				{item.hint}
																			</span>
																			{item.group === 'links' && (
																				<ArrowUpRight className="h-3 w-3" />
																			)}
																		</span>
																	)
																)}
															</button>
														</li>
													);
												})}
											</ul>
										</div>
									);
								})
							)}
						</div>

						{/* Raycast-style bottom action strip */}
						<div className="flex items-center justify-between border-t border-border bg-surface-muted/40 px-4 py-2 font-mono text-[11px] text-subtle">
							<div className="flex items-center gap-2">
								<span className="flex h-4 w-4 items-center justify-center rounded bg-accent/15 text-[9px] font-semibold text-accent">
									JM
								</span>
								<span>{siteConfig.name}</span>
							</div>
							<div className="flex items-center gap-3">
								<span className="inline-flex items-center gap-1">
									<kbd className="ray-kbd">↑</kbd>
									<kbd className="ray-kbd">↓</kbd>
									<span>{t.command.hintNavigate}</span>
								</span>
								<span className="inline-flex items-center gap-1">
									<kbd className="ray-kbd">↵</kbd>
									<span>{t.command.hintSelect}</span>
								</span>
							</div>
						</div>
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
