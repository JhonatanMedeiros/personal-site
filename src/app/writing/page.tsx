import type { Metadata } from 'next';
import { WritingListView } from '@/components/WritingListView';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
	title: 'Writing',
	description: `Engineering notes on microfrontends, design systems, and AI tooling by ${siteConfig.fullName}.`,
};

export default function WritingPage() {
	return <WritingListView />;
}
