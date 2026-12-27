'use client';

import { useCallback, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { useLocale } from '@/components/LocaleProvider';
import { useToast } from '@/components/ToastProvider';
import { siteConfig } from '@/data/site';

interface CopyEmailButtonProps {
	variant?: 'inline' | 'button' | 'icon';
	labelOverride?: string;
}

export function CopyEmailButton({ variant = 'inline', labelOverride }: CopyEmailButtonProps) {
	const { t } = useLocale();
	const { showToast } = useToast();
	const [copied, setCopied] = useState(false);

	const handleCopy = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(siteConfig.email);
			setCopied(true);
			showToast(t.command.copiedEmail);
			window.setTimeout(() => setCopied(false), 2000);
		} catch {
			window.location.href = `mailto:${siteConfig.email}`;
		}
	}, [showToast, t.command.copiedEmail]);

	if (variant === 'icon') {
		return (
			<button
				type="button"
				onClick={handleCopy}
				aria-label={copied ? t.copyEmail.copied : t.copyEmail.ariaLabel}
				title={copied ? t.copyEmail.copied : siteConfig.email}
				className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
			>
				{copied ? (
					<Check className="h-4 w-4 text-emerald-500" />
				) : (
					<Mail className="h-4 w-4" />
				)}
			</button>
		);
	}

	if (variant === 'button') {
		return (
			<button
				type="button"
				onClick={handleCopy}
				aria-label={t.copyEmail.ariaLabel}
				className="ray-glass inline-flex cursor-pointer items-center gap-2 rounded-xl border border-border-strong px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
			>
				{copied ? (
					<Check className="h-4 w-4 text-emerald-500" />
				) : (
					<Copy className="h-4 w-4 text-muted" />
				)}
				<span>{copied ? t.copyEmail.copied : labelOverride ?? t.copyEmail.label}</span>
			</button>
		);
	}

	return (
		<button
			type="button"
			onClick={handleCopy}
			aria-label={t.copyEmail.ariaLabel}
			title={siteConfig.email}
			className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
		>
			{copied ? (
				<Check className="h-4 w-4 text-emerald-500" />
			) : (
				<Mail className="h-4 w-4" />
			)}
			<span>{copied ? t.copyEmail.copied : labelOverride ?? t.copyEmail.label}</span>
		</button>
	);
}
