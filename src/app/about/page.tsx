import type { Metadata } from 'next';
import { AboutView } from '@/components/AboutView';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
	title: 'About',
	description: `Career story, focus areas, and daily tech stack of ${siteConfig.fullName}.`,
};

export default function AboutPage() {
	return <AboutView />;
}
