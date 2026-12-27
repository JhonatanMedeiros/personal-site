'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Reveal } from '@/components/Motion';
import { useLocale } from '@/components/LocaleProvider';
import type { Article } from '@/data/articles';

export function ArticleView({ article }: { article: Article }) {
	const { locale, t } = useLocale();
	const content = article.content[locale];

	return (
		<article className="mx-auto max-w-3xl px-6">
			<Reveal>
				<Link
					href="/writing"
					className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
				>
					<ArrowLeft className="h-4 w-4" />
					<span>{t.writing.backToWriting}</span>
				</Link>

				<header className="mt-8 border-b border-border pb-8">
					<div className="flex flex-wrap items-center gap-2 font-mono text-xs text-subtle">
						<time dateTime={article.publishedAt}>{content.dateLabel}</time>
						<span>·</span>
						<span>{content.readTime}</span>
					</div>

					<h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
						{content.title}
					</h1>

					<p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
						{content.excerpt}
					</p>

					<ul className="mt-5 flex flex-wrap gap-1.5">
						{article.tags.map((tag) => (
							<li
								key={tag}
								className="rounded-md border border-border bg-surface-muted/70 px-2.5 py-0.5 font-mono text-[11px] text-muted"
							>
								{tag}
							</li>
						))}
					</ul>
				</header>
			</Reveal>

			<Reveal delay={0.08}>
				<div className="mt-10 space-y-6 text-base leading-[1.8] text-muted">
					{content.blocks.map((block, index) => {
						if (block.type === 'heading') {
							return (
								<h2
									key={index}
									className="pt-4 text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
								>
									{block.text}
								</h2>
							);
						}

						if (block.type === 'paragraph') {
							return <p key={index}>{block.text}</p>;
						}

						if (block.type === 'list') {
							return (
								<ul key={index} className="space-y-2.5 pl-1">
									{block.items.map((item) => (
										<li key={item} className="flex items-start gap-3">
											<span
												aria-hidden="true"
												className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
											/>
											<span>{item}</span>
										</li>
									))}
								</ul>
							);
						}

						if (block.type === 'code') {
							return (
								<div
									key={index}
									className="overflow-x-auto rounded-2xl border border-border bg-surface p-5"
								>
									<pre className="font-mono text-xs leading-relaxed text-foreground sm:text-[13px]">
										<code>{block.code}</code>
									</pre>
								</div>
							);
						}

						return (
							<aside
								key={index}
								className="rounded-2xl border border-border-strong bg-surface p-5"
							>
								<p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
									{block.title}
								</p>
								<p className="mt-2 text-sm leading-relaxed text-foreground/90">
									{block.text}
								</p>
							</aside>
						);
					})}
				</div>
			</Reveal>
		</article>
	);
}
