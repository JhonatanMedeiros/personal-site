'use client';

import { ArrowUpRight, ExternalLink, Star } from 'lucide-react';
import { GitHubIcon } from '@/components/Icons';
import { SpotlightCard } from '@/components/SpotlightCard';
import { Reveal } from '@/components/Motion';
import { useLocale } from '@/components/LocaleProvider';
import { caseStudies, openSourceProjects } from '@/data/projects';
import { siteConfig } from '@/data/site';

interface ProjectsViewProps {
	starCounts: Record<string, number>;
}

export function ProjectsView({ starCounts }: ProjectsViewProps) {
	const { locale, t } = useLocale();

	return (
		<div className="mx-auto max-w-4xl px-6">
			{/* Page header */}
			<Reveal>
				<header className="border-b border-border pb-10">
					<p className="font-mono text-xs uppercase tracking-widest text-accent">
						{t.projects.eyebrow}
					</p>
					<h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
						{t.projects.title}
					</h1>
					<p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
						{t.projects.subtitle}
					</p>
				</header>
			</Reveal>

			{/* Production Platforms / Case studies */}
			<section className="py-12">
				<Reveal>
					<h2 className="font-mono text-xs uppercase tracking-widest text-subtle">
						{t.projects.caseStudiesHeading}
					</h2>
				</Reveal>

				<div className="mt-6 space-y-5">
					{caseStudies.map((study, index) => (
						<Reveal key={study.id} delay={0.08 * (index + 1)}>
							<SpotlightCard as="article" className="p-6 sm:p-7">
								<div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
									<div className="flex items-center gap-2.5 font-mono text-xs">
										<span className="text-subtle">{study.id}</span>
										<span className="text-border-strong">·</span>
										<span className="text-accent">{study.company}</span>
									</div>
									<span className="font-mono text-xs text-subtle">
										{study.period[locale]}
									</span>
								</div>

								<h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
									{study.title[locale]}
								</h3>

								<p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15px]">
									{study.summary[locale]}
								</p>

								<ul className="mt-4 space-y-1.5 text-sm text-muted">
									{study.highlights[locale].map((point) => (
										<li key={point} className="flex items-start gap-2.5">
											<span
												aria-hidden="true"
												className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
											/>
											<span className="leading-relaxed">{point}</span>
										</li>
									))}
								</ul>

								<ul className="mt-5 flex flex-wrap gap-1.5">
									{study.tags.map((tag) => (
										<li
											key={tag}
											className="rounded-md border border-border bg-surface-muted/70 px-2 py-0.5 font-mono text-[11px] text-muted"
										>
											{tag}
										</li>
									))}
								</ul>
							</SpotlightCard>
						</Reveal>
					))}
				</div>
			</section>

			{/* Open source projects */}
			<section className="border-t border-border pt-12">
				<Reveal>
					<div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
						<h2 className="font-mono text-xs uppercase tracking-widest text-subtle">
							{t.projects.openSourceHeading}
						</h2>
						<a
							href={`${siteConfig.social.github}?tab=repositories`}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
						>
							<GitHubIcon className="h-4 w-4" />
							<span>{t.projects.githubCta}</span>
							<ArrowUpRight className="h-3.5 w-3.5 text-subtle" />
						</a>
					</div>
				</Reveal>

				<div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
					{openSourceProjects.map((project, index) => {
						const stars = starCounts[project.repo] ?? project.fallbackStars;

						return (
							<Reveal key={project.slug} delay={0.05 * (index + 1)}>
								<SpotlightCard as="article" className="h-full p-6">
									<div className="flex h-full flex-col justify-between">
										<div>
											<div className="flex items-center justify-between gap-3">
												<h3 className="text-base font-semibold tracking-tight text-foreground">
													{project.name}
												</h3>
												<div className="flex items-center gap-2 font-mono text-xs text-subtle">
													<span>{project.language}</span>
													{stars > 0 && (
														<span className="inline-flex items-center gap-1">
															<Star className="h-3 w-3 text-amber-400" />
															{stars}
														</span>
													)}
												</div>
											</div>

											<p className="mt-2.5 text-sm leading-relaxed text-muted">
												{project.description[locale]}
											</p>
										</div>

										<div className="mt-5 flex flex-col gap-4">
											<ul className="flex flex-wrap gap-1.5">
												{project.tags.map((tag) => (
													<li
														key={tag}
														className="rounded-md border border-border bg-surface-muted/70 px-2 py-0.5 font-mono text-[11px] text-muted"
													>
														{tag}
													</li>
												))}
											</ul>

											<div className="flex items-center gap-4 border-t border-border pt-3.5 text-xs font-medium">
												<a
													href={project.repoUrl}
													target="_blank"
													rel="noopener noreferrer"
													className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-foreground"
												>
													<GitHubIcon className="h-3.5 w-3.5" />
													<span>{t.projects.viewCode}</span>
													<ArrowUpRight className="h-3 w-3 text-subtle" />
												</a>

												{project.liveUrl && (
													<a
														href={project.liveUrl}
														target="_blank"
														rel="noopener noreferrer"
														className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-foreground"
													>
														<ExternalLink className="h-3.5 w-3.5" />
														<span>{t.projects.liveDemo}</span>
														<ArrowUpRight className="h-3 w-3 text-subtle" />
													</a>
												)}
											</div>
										</div>
									</div>
								</SpotlightCard>
							</Reveal>
						);
					})}
				</div>
			</section>
		</div>
	);
}
