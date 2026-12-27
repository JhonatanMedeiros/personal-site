import type { Metadata } from 'next';
import { ProjectsView } from '@/components/ProjectsView';
import { openSourceProjects } from '@/data/projects';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
	title: 'Projects',
	description: `Selected engineering work and open-source projects by ${siteConfig.fullName}.`,
};

async function fetchGitHubStars(): Promise<Record<string, number>> {
	const counts: Record<string, number> = {};
	try {
		const response = await fetch(
			'https://api.github.com/users/JhonatanMedeiros/repos?per_page=50',
			{
				headers: { Accept: 'application/vnd.github+json' },
				next: { revalidate: 3600 },
			}
		);
		if (!response.ok) return counts;
		const repos = (await response.json()) as Array<{
			full_name?: string;
			stargazers_count?: number;
		}>;
		const tracked = new Set(openSourceProjects.map((p) => p.repo.toLowerCase()));
		for (const repo of repos) {
			if (repo.full_name && tracked.has(repo.full_name.toLowerCase())) {
				const match = openSourceProjects.find(
					(p) => p.repo.toLowerCase() === repo.full_name?.toLowerCase()
				);
				if (match && typeof repo.stargazers_count === 'number') {
					counts[match.repo] = repo.stargazers_count;
				}
			}
		}
	} catch {
		// Fall back silently to static counts when offline or rate-limited
	}
	return counts;
}

export default async function ProjectsPage() {
	const starCounts = await fetchGitHubStars();
	return <ProjectsView starCounts={starCounts} />;
}
