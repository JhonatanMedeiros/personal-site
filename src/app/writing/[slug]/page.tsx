import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleView } from '@/components/ArticleView';
import { articles, getArticleBySlug } from '@/data/articles';
import { siteConfig } from '@/data/site';

export function generateStaticParams() {
	return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;
	const article = getArticleBySlug(slug);
	if (!article) return {};

	return {
		title: article.content.en.title,
		description: article.content.en.excerpt,
		openGraph: {
			type: 'article',
			publishedTime: article.publishedAt,
			authors: [siteConfig.fullName],
			title: article.content.en.title,
			description: article.content.en.excerpt,
		},
	};
}

export default async function ArticlePage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const article = getArticleBySlug(slug);
	if (!article) {
		notFound();
	}

	return <ArticleView article={article} />;
}
