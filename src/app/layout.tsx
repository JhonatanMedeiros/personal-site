import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { ThemeProvider } from '@/components/ThemeProvider';
import { LocaleProvider } from '@/components/LocaleProvider';
import { ToastProvider } from '@/components/ToastProvider';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CommandPalette } from '@/components/CommandPalette';
import { siteConfig } from '@/data/site';
import './globals.css';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
	display: 'swap',
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
	display: 'swap',
});

export const metadata: Metadata = {
	metadataBase: new URL(siteConfig.url),
	title: {
		default: `${siteConfig.fullName} — ${siteConfig.role}`,
		template: `%s | ${siteConfig.fullName}`,
	},
	description: siteConfig.description,
	keywords: [
		'Jhonatan de Medeiros',
		'Jhonatan Medeiros',
		'Senior Software Engineer',
		'Mercado Livre',
		'Microfrontends',
		'React',
		'Angular',
		'TypeScript',
		'Node.js',
		'Design Systems',
		'AI Tooling',
		'Portfolio',
	],
	authors: [{ name: siteConfig.fullName, url: siteConfig.url }],
	creator: siteConfig.fullName,
	icons: {
		icon: [
			{ url: '/favicon.ico', sizes: 'any' },
			{ url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
			{ url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
		],
		apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
	},
	manifest: '/site.webmanifest',
	openGraph: {
		type: 'website',
		locale: 'en_US',
		alternateLocale: ['pt_BR'],
		url: siteConfig.url,
		title: `${siteConfig.fullName} — ${siteConfig.role}`,
		description: siteConfig.description,
		siteName: siteConfig.name,
	},
	twitter: {
		card: 'summary_large_image',
		title: `${siteConfig.fullName} — ${siteConfig.role}`,
		description: siteConfig.description,
	},
};

export const viewport: Viewport = {
	themeColor: [
		{ media: '(prefers-color-scheme: light)', color: '#f6f6f8' },
		{ media: '(prefers-color-scheme: dark)', color: '#07080a' },
	],
};

const personJsonLd = {
	'@context': 'https://schema.org',
	'@type': 'Person',
	name: siteConfig.fullName,
	alternateName: siteConfig.name,
	url: siteConfig.url,
	image: `${siteConfig.url}${siteConfig.profileImage}`,
	email: `mailto:${siteConfig.email}`,
	jobTitle: siteConfig.role,
	worksFor: {
		'@type': 'Organization',
		name: siteConfig.company,
	},
	address: {
		'@type': 'PostalAddress',
		addressLocality: 'Florianópolis',
		addressRegion: 'SC',
		addressCountry: 'BR',
	},
	sameAs: [siteConfig.social.github, siteConfig.social.linkedin],
	knowsAbout: [
		'Microfrontends',
		'React',
		'TypeScript',
		'Angular',
		'Node.js',
		'Module Federation',
		'Design Systems',
		'Nx',
		'AI Agents',
		'OpenLayers',
		'Leaflet',
	],
};

const themeInitScript = `
(function() {
	try {
		var saved = localStorage.getItem('theme');
		var theme = saved === 'light' || saved === 'dark'
			? saved
			: (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
		if (theme === 'dark') {
			document.documentElement.classList.add('dark');
		} else {
			document.documentElement.classList.remove('dark');
		}
	} catch (e) {
		document.documentElement.classList.add('dark');
	}
})();
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html
			lang="en"
			suppressHydrationWarning
			className={`${geistSans.variable} ${geistMono.variable}`}
		>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
				/>
			</head>
			<body className="min-h-screen bg-background text-foreground antialiased ambient-grid">
				<ThemeProvider>
					<LocaleProvider>
						<ToastProvider>
							<div className="relative flex min-h-screen flex-col">
								<Header />
								<main className="flex-1 pt-24 pb-20 sm:pt-28 sm:pb-24">{children}</main>
								<Footer />
							</div>
							<CommandPalette />
						</ToastProvider>
					</LocaleProvider>
				</ThemeProvider>
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}
