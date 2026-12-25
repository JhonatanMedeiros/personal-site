'use client';

import Link from 'next/link';
import { FileDown, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/Icons';
import { useLocale } from '@/components/LocaleProvider';
import { siteConfig } from '@/data/site';

export function Footer() {
	const { t } = useLocale();
	const currentYear = new Date().getFullYear();

	return (
		<footer className="border-t border-border">
			<div className="mx-auto flex max-w-4xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
				<div className="space-y-1">
					<p className="text-sm font-medium text-foreground">{siteConfig.fullName}</p>
					<p className="font-mono text-xs text-subtle">
						{t.footer.location} · © {currentYear}
					</p>
				</div>

				<div className="flex flex-wrap items-center gap-5">
					<nav
						aria-label={t.nav.footerAriaLabel}
						className="flex items-center gap-4 text-sm text-muted"
					>
						{t.nav.items.map((item) => (
							<Link
								key={item.id}
								href={item.href}
								className="transition-colors hover:text-foreground"
							>
								{item.name}
							</Link>
						))}
					</nav>

					<span className="hidden h-4 w-px bg-border sm:inline-block" aria-hidden="true" />

					<div className="flex items-center gap-2">
						<a
							href={siteConfig.social.github}
							target="_blank"
							rel="noopener noreferrer"
							aria-label="GitHub"
							className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
						>
							<GitHubIcon className="h-4 w-4" />
						</a>
						<a
							href={siteConfig.social.linkedin}
							target="_blank"
							rel="noopener noreferrer"
							aria-label="LinkedIn"
							className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
						>
							<LinkedInIcon className="h-4 w-4" />
						</a>
						<a
							href={`mailto:${siteConfig.email}`}
							aria-label={t.footer.emailLabel}
							className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
						>
							<Mail className="h-4 w-4" />
						</a>
						<a
							href={siteConfig.cv}
							download
							aria-label={t.footer.downloadCvLabel}
							className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
						>
							<FileDown className="h-4 w-4" />
						</a>
					</div>
				</div>
			</div>
		</footer>
	);
}
