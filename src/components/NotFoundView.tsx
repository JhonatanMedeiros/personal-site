'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useLocale } from '@/components/LocaleProvider';

export function NotFoundView() {
	const { t } = useLocale();

	return (
		<div className="mx-auto flex min-h-[60vh] max-w-4xl flex-col items-center justify-center px-6 text-center">
			<p className="font-mono text-xs uppercase tracking-widest text-subtle">
				{t.notFound.eyebrow}
			</p>
			<h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
				{t.notFound.title}
			</h1>
			<p className="mt-4 max-w-md text-base text-muted">{t.notFound.description}</p>
			<Link
				href="/"
				className="mt-8 inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
			>
				<ArrowLeft className="h-4 w-4" />
				<span>{t.notFound.backHome}</span>
			</Link>
		</div>
	);
}
