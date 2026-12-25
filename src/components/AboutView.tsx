'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Briefcase, Globe, MapPin } from 'lucide-react';
import { Reveal } from '@/components/Motion';
import { useLocale } from '@/components/LocaleProvider';
import { siteConfig } from '@/data/site';

export function AboutView() {
	const { t } = useLocale();

	return (
		<div className="mx-auto max-w-4xl px-6">
			{/* Page header */}
			<Reveal>
				<header className="border-b border-border pb-10">
					<p className="font-mono text-xs uppercase tracking-widest text-subtle">
						{t.about.eyebrow}
					</p>
					<h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
						{t.about.title}
					</h1>
					<p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
						{t.about.lead}
					</p>
				</header>
			</Reveal>

			{/* Narrative & profile sidebar */}
			<section className="grid grid-cols-1 gap-10 py-12 md:grid-cols-12 md:gap-12">
				<div className="md:col-span-5">
					<Reveal delay={0.08}>
						<div className="space-y-4 md:sticky md:top-24">
							<div className="overflow-hidden rounded-2xl border border-border bg-surface p-2">
								<div className="relative aspect-square w-full overflow-hidden rounded-xl bg-surface-muted">
									<Image
										src={siteConfig.profileImage}
										alt={siteConfig.name}
										fill
										priority
										sizes="(max-width: 768px) 100vw, 320px"
										className="object-cover object-center"
									/>
								</div>
							</div>

							<div className="rounded-2xl border border-border bg-surface p-5">
								<dl className="space-y-3.5 text-sm">
									<div className="flex items-start gap-3">
										<Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-subtle" />
										<div>
											<dt className="font-mono text-[11px] uppercase tracking-wider text-subtle">
												{t.about.currentRoleLabel}
											</dt>
											<dd className="mt-0.5 text-foreground">
												{t.about.currentRoleValue}
											</dd>
										</div>
									</div>

									<div className="flex items-start gap-3 border-t border-border pt-3.5">
										<MapPin className="mt-0.5 h-4 w-4 shrink-0 text-subtle" />
										<div>
											<dt className="font-mono text-[11px] uppercase tracking-wider text-subtle">
												{t.about.locationLabel}
											</dt>
											<dd className="mt-0.5 text-foreground">{t.about.locationValue}</dd>
										</div>
									</div>

									<div className="flex items-start gap-3 border-t border-border pt-3.5">
										<Globe className="mt-0.5 h-4 w-4 shrink-0 text-subtle" />
										<div>
											<dt className="font-mono text-[11px] uppercase tracking-wider text-subtle">
												{t.about.languagesLabel}
											</dt>
											<dd className="mt-0.5 space-y-0.5 text-foreground">
												{t.about.languages.map((lang) => (
													<p key={lang.name}>
														{lang.name}{' '}
														<span className="text-muted">· {lang.level}</span>
													</p>
												))}
											</dd>
										</div>
									</div>
								</dl>
							</div>
						</div>
					</Reveal>
				</div>

				<div className="md:col-span-7">
					<Reveal delay={0.14}>
						<div className="space-y-5 text-base leading-[1.8] text-muted">
							{t.about.paragraphs.map((paragraph, index) => (
								<p key={index} className={index === 0 ? 'text-foreground/90' : undefined}>
									{paragraph}
								</p>
							))}
						</div>

						<div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-8">
							<Link
								href="/resume"
								className="group inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
							>
								<span>{t.about.exploreResume}</span>
								<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
							</Link>
							<a
								href={`mailto:${siteConfig.email}`}
								className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
							>
								<span>{t.about.getInTouch}</span>
							</a>
						</div>
					</Reveal>
				</div>
			</section>

			{/* Categorized skills */}
			<section className="border-t border-border pt-12">
				<Reveal>
					<p className="font-mono text-xs uppercase tracking-widest text-subtle">
						{t.about.stackEyebrow}
					</p>
					<h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
						{t.about.stackHeading}
					</h2>
				</Reveal>

				<div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
					{t.about.skillGroups.map((group, index) => (
						<Reveal key={group.category} delay={0.06 * (index + 1)}>
							<div className="h-full rounded-2xl border border-border bg-surface p-6">
								<h3 className="font-mono text-xs font-medium uppercase tracking-wider text-subtle">
									{group.category}
								</h3>
								<ul className="mt-4 flex flex-wrap gap-2">
									{group.items.map((skill) => (
										<li
											key={skill}
											className="rounded-lg border border-border bg-surface-muted/70 px-3 py-1.5 text-sm text-foreground"
										>
											{skill}
										</li>
									))}
								</ul>
							</div>
						</Reveal>
					))}
				</div>
			</section>
		</div>
	);
}
