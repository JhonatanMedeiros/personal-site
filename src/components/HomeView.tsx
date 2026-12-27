'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
	ArrowRight,
	ArrowUpRight,
	Cpu,
	Download,
	Layers,
	Map,
	MapPin,
	ShieldCheck,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/Icons';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { RaycastBeams } from '@/components/RaycastBeams';
import { SpotlightCard } from '@/components/SpotlightCard';
import { Reveal } from '@/components/Motion';
import { useLocale } from '@/components/LocaleProvider';
import { articles } from '@/data/articles';
import { openSourceProjects } from '@/data/projects';
import { siteConfig } from '@/data/site';

const specialtyVisuals = [
	{
		icon: <Layers className="h-4 w-4" />,
		accent: 'bg-[#FF6363]/15 text-[#FF6363] border-[#FF6363]/25',
	},
	{
		icon: <Cpu className="h-4 w-4" />,
		accent: 'bg-violet-500/15 text-violet-400 border-violet-500/25',
	},
	{
		icon: <Map className="h-4 w-4" />,
		accent: 'bg-sky-500/15 text-sky-400 border-sky-500/25',
	},
	{
		icon: <ShieldCheck className="h-4 w-4" />,
		accent: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/25',
	},
];

export function HomeView() {
	const { locale, t } = useLocale();
	const featuredProjects = openSourceProjects.filter((project) => project.featured).slice(0, 3);
	const latestArticles = articles.slice(0, 2);

	return (
		<div className="relative">
			<RaycastBeams />

			<div className="mx-auto max-w-4xl px-6">
				{/* Hero */}
				<section className="pt-4 pb-14 sm:pt-10 sm:pb-16">
					<div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
						<div className="order-2 md:order-1 md:col-span-7">
							<Reveal delay={0}>
								<div className="ray-glass inline-flex items-center gap-2 rounded-full border border-border-strong px-3 py-1 text-xs text-muted">
									<span className="relative flex h-2 w-2">
										<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
										<span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
									</span>
									<span>{t.home.roleBadge}</span>
									<span className="text-border-strong">·</span>
									<span className="inline-flex items-center gap-1">
										<MapPin className="h-3 w-3 text-subtle" />
										{t.home.locationShort}
									</span>
								</div>
							</Reveal>

							<Reveal delay={0.06}>
								<h1 className="mt-6 text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl md:text-[3.5rem] md:leading-[1.05]">
									{siteConfig.name}
								</h1>
							</Reveal>

							<Reveal delay={0.12}>
								<p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
									{t.home.headline}
								</p>
							</Reveal>

							<Reveal delay={0.18}>
								<div className="mt-8 flex flex-wrap items-center gap-3">
									<Link
										href="/resume"
										className="group inline-flex items-center gap-2 rounded-xl bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-lg shadow-black/15 transition-all hover:opacity-90"
									>
										<span>{t.home.viewResume}</span>
										<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
									</Link>

									<a
										href={siteConfig.cvByLocale[locale]}
										download
										className="ray-glass inline-flex items-center gap-2 rounded-xl border border-border-strong px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
									>
										<Download className="h-4 w-4 text-muted" />
										<span>{t.home.downloadCv}</span>
									</a>
								</div>
							</Reveal>

							<Reveal delay={0.24}>
								<div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-muted">
									<a
										href={siteConfig.social.github}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
									>
										<GitHubIcon className="h-4 w-4" />
										<span>GitHub</span>
										<ArrowUpRight className="h-3.5 w-3.5 text-subtle" />
									</a>
									<span className="h-3.5 w-px bg-border" aria-hidden="true" />
									<a
										href={siteConfig.social.linkedin}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
									>
										<LinkedInIcon className="h-4 w-4" />
										<span>LinkedIn</span>
										<ArrowUpRight className="h-3.5 w-3.5 text-subtle" />
									</a>
									<span className="h-3.5 w-px bg-border" aria-hidden="true" />
									<CopyEmailButton variant="inline" />
								</div>
							</Reveal>
						</div>

						<div className="order-1 md:order-2 md:col-span-5">
							<Reveal delay={0.1}>
								<div className="mx-auto max-w-[280px] sm:max-w-[300px] md:max-w-none">
									<SpotlightCard className="p-2">
										<div className="relative aspect-square w-full overflow-hidden rounded-xl bg-surface-muted">
											<Image
												src={siteConfig.profileImage}
												alt={siteConfig.name}
												fill
												priority
												sizes="(max-width: 768px) 300px, 340px"
												className="object-cover object-center"
											/>
										</div>
										<div className="flex items-center justify-between px-2 pt-2.5 pb-1 font-mono text-[11px] text-subtle">
											<span>SENIOR SWE · MELI</span>
											<span>REACT / TS / NODE</span>
										</div>
									</SpotlightCard>
								</div>
							</Reveal>
						</div>
					</div>

					{/* Raycast-style floating announcement spotlight pill */}
					<Reveal delay={0.26}>
						<div className="mt-10 flex justify-start md:justify-center">
							<Link
								href="/projects"
								className="ray-glass group inline-flex items-center gap-3.5 rounded-2xl border border-border-strong px-4 py-2.5 transition-all hover:border-accent/40"
							>
								<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent-soft text-accent">
									<Layers className="h-4 w-4" />
								</span>
								<div className="text-left">
									<p className="text-xs font-semibold text-foreground sm:text-[13px]">
										{locale === 'en'
											? 'Building the Lego Platform @ Mercado Livre'
											: 'Construindo a Plataforma Lego @ Mercado Livre'}
									</p>
									<p className="text-[11px] text-muted sm:text-xs">
										{locale === 'en'
											? 'Microfrontends, design systems & AI tooling in production'
											: 'Microfrontends, design systems e ferramentas de IA em produção'}
									</p>
								</div>
								<ArrowUpRight className="h-4 w-4 shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
							</Link>
						</div>
					</Reveal>
				</section>

				{/* Editorial metrics strip */}
				<Reveal delay={0.18}>
					<section
						aria-label={t.home.statsAriaLabel}
						className="grid grid-cols-1 divide-y divide-border border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0"
					>
						{t.home.stats.map((stat) => (
							<div key={stat.value} className="py-6 sm:px-6 sm:first:pl-0 sm:last:pr-0">
								<p className="text-2xl font-semibold tracking-tight text-foreground">
									{stat.value}
								</p>
								<p className="mt-1 text-sm text-muted">{stat.label}</p>
							</div>
						))}
					</section>
				</Reveal>

				{/* Specialties */}
				<section className="pt-16 sm:pt-20">
					<Reveal delay={0.08}>
						<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
							<div>
								<p className="font-mono text-xs uppercase tracking-widest text-accent">
									{t.home.focusEyebrow}
								</p>
								<h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
									{t.home.focusHeading}
								</h2>
							</div>
							<Link
								href="/about"
								className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
							>
								<span>{t.home.aboutLink}</span>
								<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
							</Link>
						</div>
					</Reveal>

					<div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
						{t.home.specialties.map((item, index) => {
							const visual = specialtyVisuals[index % specialtyVisuals.length];
							return (
								<Reveal key={item.id} delay={0.06 * (index + 1)}>
									<SpotlightCard as="article" className="h-full p-6">
										<div className="flex h-full flex-col justify-between">
											<div>
												<div className="flex items-center justify-between">
													<span
														className={`flex h-9 w-9 items-center justify-center rounded-xl border ${visual.accent}`}
													>
														{visual.icon}
													</span>
													<span className="font-mono text-xs text-subtle">
														{item.id}
													</span>
												</div>
												<h3 className="mt-4 text-lg font-medium tracking-tight text-foreground">
													{item.title}
												</h3>
												<p className="mt-2 text-sm leading-relaxed text-muted">
													{item.description}
												</p>
											</div>

											<ul className="mt-5 flex flex-wrap gap-1.5">
												{item.tags.map((tag) => (
													<li
														key={tag}
														className="rounded-md border border-border bg-surface-muted/70 px-2 py-0.5 font-mono text-[11px] text-muted"
													>
														{tag}
													</li>
												))}
											</ul>
										</div>
									</SpotlightCard>
								</Reveal>
							);
						})}
					</div>
				</section>

				{/* Featured Open Source preview */}
				<section className="mt-16 border-t border-border pt-16 sm:mt-20">
					<Reveal>
						<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
							<div>
								<p className="font-mono text-xs uppercase tracking-widest text-accent">
									{t.home.projectsEyebrow}
								</p>
								<h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
									{t.home.projectsHeading}
								</h2>
							</div>
							<Link
								href="/projects"
								className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
							>
								<span>{t.home.allProjectsLink}</span>
								<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
							</Link>
						</div>
					</Reveal>

					<div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
						{featuredProjects.map((project, index) => (
							<Reveal key={project.slug} delay={0.06 * (index + 1)}>
								<SpotlightCard className="h-full">
									<a
										href={project.liveUrl ?? project.repoUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="group flex h-full flex-col justify-between p-5"
									>
										<div>
											<div className="flex items-center justify-between gap-2">
												<h3 className="text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
													{project.name}
												</h3>
												<ArrowUpRight className="h-4 w-4 shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
											</div>
											<p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
												{project.description[locale]}
											</p>
										</div>
										<p className="mt-4 font-mono text-[11px] text-subtle">
											{project.tags.slice(0, 3).join(' · ')}
										</p>
									</a>
								</SpotlightCard>
							</Reveal>
						))}
					</div>
				</section>

				{/* Latest Writing preview */}
				<section className="mt-16 border-t border-border pt-16 sm:mt-20">
					<Reveal>
						<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
							<div>
								<p className="font-mono text-xs uppercase tracking-widest text-accent">
									{t.home.writingEyebrow}
								</p>
								<h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
									{t.home.writingHeading}
								</h2>
							</div>
							<Link
								href="/writing"
								className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
							>
								<span>{t.home.allWritingLink}</span>
								<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
							</Link>
						</div>
					</Reveal>

					<SpotlightCard className="mt-6">
						<ul className="divide-y divide-border">
							{latestArticles.map((article) => {
								const item = article.content[locale];
								return (
									<li key={article.slug}>
										<Link
											href={`/writing/${article.slug}`}
											className="group flex flex-col justify-between gap-2 p-5 transition-colors hover:bg-surface-muted/40 sm:flex-row sm:items-center"
										>
											<div className="min-w-0">
												<h3 className="text-base font-medium tracking-tight text-foreground transition-colors group-hover:text-accent">
													{item.title}
												</h3>
												<p className="mt-1 line-clamp-1 text-sm text-muted">
													{item.excerpt}
												</p>
											</div>
											<span className="shrink-0 font-mono text-xs text-subtle">
												{item.dateLabel} · {item.readTime}
											</span>
										</Link>
									</li>
								);
							})}
						</ul>
					</SpotlightCard>
				</section>
			</div>
		</div>
	);
}
