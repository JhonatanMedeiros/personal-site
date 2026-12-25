import type { Metadata } from 'next';
import { ResumeView } from '@/components/ResumeView';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
	title: 'Resume',
	description: `Work experience, education, and certifications of ${siteConfig.fullName}.`,
};

export default function ResumePage() {
	return <ResumeView />;
}
