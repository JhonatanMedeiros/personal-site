'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/Motion';
import { useLocale } from '@/components/LocaleProvider';
import { articles } from '@/data/articles';

export function WritingListView() {
	const { locale, t } = useLocale();

	return (
		<div className="mx-auto max-w-4xl px-6">
			<Reveal>
				<header className="border-b border-border pb-10">
					<p className="font-mono text-xs uppercase tracking-widest text-subtle">
						{t.writing.eyebrow}
					</p>
					<h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
						{t.writing.title}
					</h1>
					<p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
						{t.writing.subtitle}
					</p>
				</header>
			</Reveal>

			<section className="py-10">
				<ul className="divide-y divide-border">
					{articles.map((article, index) => {
						const item = article.content[locale];

						return (
							<li key={article.slug} className="py-7 first:pt-2 last:pb-0">
								<Reveal delay={0.06 * (index + 1)}>
									<Link
										href={`/writing/${article.slug}`}
										className="group block rounded-2xl border border-transparent p-4 -mx-4 transition-colors hover:border-border hover:bg-surface"
									>
										<div className="flex flex-wrap items-center gap-2 font-mono text-xs text-subtle">
											<time dateTime={article.publishedAt}>{item.dateLabel}</time>
											<span>·</span>
											<span>{item.readTime}</span>
										</div>

										<h2 className="mt-2.5 text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
											{item.title}
										</h2>

										<p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">
											{item.excerpt}
										</p>

										<div className="mt-4 flex flex-wrap items-center justify-between gap-3">
											<div className="flex flex-wrap gap-1.5">
												{article.tags.map((tag) => (
													<span
														key={tag}
														className="rounded-md border border-border bg-surface-muted/70 px-2 py-0.5 font-mono text-[11px] text-muted"
													>
														{tag}
													</span>
												))}
											</div>

											<span className="inline-flex items-center gap-1 text-xs font-medium text-muted transition-colors group-hover:text-foreground">
												<span>{t.writing.readArticle}</span>
												<ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
											</span>
										</div>
									</Link>
								</Reveal>
							</li>
						);
					})}
				</ul>
			</section>
		</div>
	);
}
