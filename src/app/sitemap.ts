import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/site';
import { articles } from '@/data/articles';

export default function sitemap(): MetadataRoute.Sitemap {
	const now = new Date();
	const staticRoutes = ['', '/about', '/projects', '/writing', '/resume'].map((route) => ({
		url: `${siteConfig.url}${route}`,
		lastModified: now,
		changeFrequency: 'monthly' as const,
		priority: route === '' ? 1 : 0.8,
	}));

	const articleRoutes = articles.map((article) => ({
		url: `${siteConfig.url}/writing/${article.slug}`,
		lastModified: new Date(article.publishedAt),
		changeFrequency: 'yearly' as const,
		priority: 0.7,
	}));

	return [...staticRoutes, ...articleRoutes];
}
