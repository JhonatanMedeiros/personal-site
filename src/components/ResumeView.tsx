'use client';

import { Award, Download, GraduationCap } from 'lucide-react';
import { Reveal } from '@/components/Motion';
import { useLocale } from '@/components/LocaleProvider';
import { siteConfig } from '@/data/site';

export function ResumeView() {
	const { t } = useLocale();

	return (
		<div className="mx-auto max-w-4xl px-6">
			{/* Page header */}
			<Reveal>
				<header className="flex flex-col justify-between gap-6 border-b border-border pb-10 sm:flex-row sm:items-end">
					<div>
						<p className="font-mono text-xs uppercase tracking-widest text-subtle">
							{t.resume.eyebrow}
						</p>
						<h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
							{t.resume.title}
						</h1>
						<p className="mt-3 max-w-xl text-base text-muted">{t.resume.subtitle}</p>
					</div>

					<a
						href={siteConfig.cv}
						download
						className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
					>
						<Download className="h-4 w-4" />
						<span>{t.resume.downloadPdf}</span>
					</a>
				</header>
			</Reveal>

			{/* Experience timeline */}
			<section className="py-12">
				<Reveal>
					<h2 className="font-mono text-xs uppercase tracking-widest text-subtle">
						{t.resume.experienceHeading}
					</h2>
				</Reveal>

				<ol className="relative mt-8 space-y-6 border-l border-border pl-6 sm:pl-8">
					{t.resume.experience.map((exp, index) => (
						<li key={`${exp.company}-${exp.period}`} className="relative">
							<span
								aria-hidden="true"
								className={`absolute -left-[29px] top-6 flex h-3 w-3 items-center justify-center rounded-full border sm:-left-[37px] ${
									exp.current
										? 'border-emerald-500/40 bg-emerald-500/20'
										: 'border-border-strong bg-background'
								}`}
							>
								<span
									className={`h-1.5 w-1.5 rounded-full ${
										exp.current ? 'bg-emerald-500' : 'bg-subtle'
									}`}
								/>
							</span>

							<Reveal delay={0.06 * (index + 1)}>
								<article className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong">
									<div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
										<div>
											<div className="flex flex-wrap items-center gap-2">
												<h3 className="text-lg font-semibold tracking-tight text-foreground">
													{exp.company}
												</h3>
												{exp.current && (
													<span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
														{t.resume.currentBadge}
													</span>
												)}
											</div>
											<p className="mt-0.5 text-sm font-medium text-accent">
												{exp.role}
											</p>
										</div>

										<div className="text-left sm:text-right">
											<p className="font-mono text-xs text-muted">{exp.period}</p>
											{exp.location && (
												<p className="mt-0.5 font-mono text-[11px] text-subtle">
													{exp.location}
												</p>
											)}
										</div>
									</div>

									{exp.description && (
										<p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
											{exp.description}
										</p>
									)}

									{exp.bullets && exp.bullets.length > 0 && (
										<ul className="mt-4 space-y-1.5 text-sm text-muted">
											{exp.bullets.map((bullet) => (
												<li key={bullet} className="flex items-start gap-2.5">
													<span
														aria-hidden="true"
														className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
													/>
													<span className="leading-relaxed">{bullet}</span>
												</li>
											))}
										</ul>
									)}

									{exp.highlights && exp.highlights.length > 0 && (
										<ul className="mt-5 flex flex-wrap gap-1.5">
											{exp.highlights.map((tech) => (
												<li
													key={tech}
													className="rounded-md border border-border bg-surface-muted/70 px-2 py-0.5 font-mono text-[11px] text-muted"
												>
													{tech}
												</li>
											))}
										</ul>
									)}
								</article>
							</Reveal>
						</li>
					))}
				</ol>
			</section>

			{/* Education */}
			<section className="border-t border-border py-12">
				<Reveal>
					<h2 className="font-mono text-xs uppercase tracking-widest text-subtle">
						{t.resume.educationHeading}
					</h2>

					<div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center">
						<div className="flex items-start gap-4">
							<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-muted text-foreground">
								<GraduationCap className="h-5 w-5" />
							</div>
							<div>
								<h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
									{t.resume.education.institution}
								</h3>
								<p className="mt-0.5 text-sm text-muted">
									{t.resume.education.degree}
								</p>
							</div>
						</div>
						<span className="font-mono text-xs text-subtle sm:shrink-0">
							{t.resume.education.period}
						</span>
					</div>
				</Reveal>
			</section>

			{/* Certifications */}
			<section className="border-t border-border pt-12">
				<Reveal>
					<h2 className="font-mono text-xs uppercase tracking-widest text-subtle">
						{t.resume.certificationsHeading}
					</h2>
				</Reveal>

				<ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
					{t.resume.certifications.map((cert, index) => (
						<li key={cert}>
							<Reveal delay={0.05 * (index + 1)}>
								<div className="flex h-full items-start gap-3 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong">
									<Award className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
									<span className="text-sm font-medium leading-snug text-foreground">
										{cert}
									</span>
								</div>
							</Reveal>
						</li>
					))}
				</ul>
			</section>
		</div>
	);
}
