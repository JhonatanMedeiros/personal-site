import type { Locale } from './site';

export interface CaseStudy {
	id: string;
	company: string;
	period: Record<Locale, string>;
	title: Record<Locale, string>;
	summary: Record<Locale, string>;
	highlights: Record<Locale, string[]>;
	tags: string[];
}

export interface OpenSourceProject {
	slug: string;
	repo: string;
	name: string;
	featured?: boolean;
	language: string;
	fallbackStars: number;
	repoUrl: string;
	liveUrl?: string;
	description: Record<Locale, string>;
	tags: string[];
}

export const caseStudies: CaseStudy[] = [
	{
		id: '01',
		company: 'Mercado Livre · Mercado Envios',
		period: {
			en: '2025 — Present',
			pt: '2025 — Atual',
		},
		title: {
			en: 'Lego — Warehouse Workflow Orchestration Platform',
			pt: 'Lego — Plataforma de Orquestração de Fluxos de Warehouse',
		},
		summary: {
			en: 'Modular front-end platform bridging physical fulfillment operations and digital workflows across Mercado Envios distribution centers at high daily volume.',
			pt: 'Plataforma front-end modular que conecta operações físicas de fulfillment a workflows digitais nos centros de distribuição do Mercado Envios em alto volume diário.',
		},
		highlights: {
			en: [
				'Microfrontend architecture powered by React 19, Nx, Lerna, Rollup, and Module Federation',
				'Continuous evolution of a shared design system consumed across multiple product squads',
				'Internal AI agent and automation tooling built to accelerate engineering workflows',
			],
			pt: [
				'Arquitetura de microfrontends com React 19, Nx, Lerna, Rollup e Module Federation',
				'Evolução contínua de um design system compartilhado entre múltiplas squads',
				'Ferramentas internas de IA e automação para acelerar entregas no ecossistema',
			],
		},
		tags: ['React 19', 'TypeScript', 'Module Federation', 'Nx', 'Storybook', 'AI Tooling'],
	},
	{
		id: '02',
		company: '4Asset',
		period: {
			en: '2019 — 2025',
			pt: '2019 — 2025',
		},
		title: {
			en: 'Territorial Governance & Geospatial Web Systems',
			pt: 'Sistemas Web de Governança Territorial & GeoDados',
		},
		summary: {
			en: 'Led front-end architecture for scalable land and territorial governance platforms combining complex geospatial visualization with reusable UI libraries.',
			pt: 'Liderança da arquitetura front-end para plataformas escaláveis de governança territorial, combinando visualização geoespacial complexa e bibliotecas de UI reutilizáveis.',
		},
		highlights: {
			en: [
				'Interactive map layers and geospatial workflows built with OpenLayers, Leaflet, and GeoJSON',
				'Monorepo architecture with Nx, Angular 18, custom design libraries, and Web Components',
				'GraphQL & Node.js integrations paired with predictable Redux state and CI/CD on AWS',
			],
			pt: [
				'Camadas interativas de mapas e fluxos geoespaciais com OpenLayers, Leaflet e GeoJSON',
				'Arquitetura monorepo com Nx, Angular 18, bibliotecas de design e Web Components',
				'Integrações GraphQL e Node.js com estado previsível em Redux e CI/CD na AWS',
			],
		},
		tags: ['Angular 18', 'TypeScript', 'OpenLayers', 'Leaflet', 'GraphQL', 'Nx', 'Docker'],
	},
];

export const openSourceProjects: OpenSourceProject[] = [
	{
		slug: 'homora',
		repo: 'JhonatanMedeiros/homora',
		name: 'Homora',
		featured: true,
		language: 'TypeScript',
		fallbackStars: 3,
		repoUrl: 'https://github.com/JhonatanMedeiros/homora',
		liveUrl: 'https://homora-dash.vercel.app',
		description: {
			en: 'Self-hosted startpage and dashboard for homelabs: organize services, monitor health, connect Proxmox and Docker, and let AI agents propose changes under human approval.',
			pt: 'Página inicial self-hosted para homelab: organize serviços, monitore saúde, integre Proxmox e Docker e deixe agentes de IA proporem mudanças sob sua aprovação.',
		},
		tags: ['TypeScript', 'Self-hosted', 'Proxmox', 'Docker', 'AI Agents'],
	},
	{
		slug: 'agent-tavern',
		repo: 'JhonatanMedeiros/agent-tavern',
		name: 'Agent Tavern',
		featured: true,
		language: 'TypeScript',
		fallbackStars: 1,
		repoUrl: 'https://github.com/JhonatanMedeiros/agent-tavern',
		description: {
			en: 'Orca plugin that visualizes your active AI coding agents as adventurers gathered in a guild tavern, bringing playful observability to multi-agent workflows.',
			pt: 'Plugin para Orca que representa seus agentes de IA ativos como aventureiros em uma taverna de guilda, trazendo observabilidade lúdica para fluxos multi-agente.',
		},
		tags: ['TypeScript', 'Orca Plugin', 'AI Agents'],
	},
	{
		slug: 'personal-site',
		repo: 'JhonatanMedeiros/personal-site',
		name: 'jhonatanmedeiros.dev',
		featured: true,
		language: 'TypeScript',
		fallbackStars: 1,
		repoUrl: 'https://github.com/JhonatanMedeiros/personal-site',
		liveUrl: 'https://www.jhonatanmedeiros.dev',
		description: {
			en: 'This portfolio — built with Next.js 16 App Router, React 19, Tailwind CSS v4, Framer Motion, bilingual EN/PT switching, dynamic OG cards, and a ⌘K command palette.',
			pt: 'Este portfólio — construído com Next.js 16 App Router, React 19, Tailwind CSS v4, Framer Motion, suporte bilíngue EN/PT, cards OG dinâmicos e command palette ⌘K.',
		},
		tags: ['Next.js 16', 'React 19', 'Tailwind v4', 'TypeScript'],
	},
	{
		slug: 'nlw-expert-14-polls',
		repo: 'JhonatanMedeiros/nlw-expert-14-polls',
		name: 'Realtime Polls API',
		language: 'TypeScript',
		fallbackStars: 2,
		repoUrl: 'https://github.com/JhonatanMedeiros/nlw-expert-14-polls',
		description: {
			en: 'Real-time polling API built with Fastify, Prisma ORM, TypeScript, and WebSockets for instant vote tallying.',
			pt: 'API de enquetes em tempo real construída com Fastify, Prisma ORM, TypeScript e WebSockets para apuração instantânea.',
		},
		tags: ['Node.js', 'Fastify', 'Prisma', 'TypeScript'],
	},
	{
		slug: 'bank-account-front',
		repo: 'JhonatanMedeiros/bank-account-front',
		name: 'Bank Account Suite',
		language: 'TypeScript',
		fallbackStars: 3,
		repoUrl: 'https://github.com/JhonatanMedeiros/bank-account-front',
		description: {
			en: 'Full-stack banking sandbox pairing an Angular front-end with a TypeScript/Express REST API to explore clean architecture and automated CI workflows.',
			pt: 'Aplicação bancária full-stack integrando front-end Angular a uma API REST em Node.js/TypeScript para explorar arquitetura limpa e CI automatizado.',
		},
		tags: ['Angular', 'Node.js', 'Express', 'TypeScript'],
	},
	{
		slug: 'javaflix',
		repo: 'JhonatanMedeiros/javaflix',
		name: 'JavaFlix',
		language: 'Java',
		fallbackStars: 8,
		repoUrl: 'https://github.com/JhonatanMedeiros/javaflix',
		description: {
			en: 'An early desktop Netflix interface clone built in Java & Maven — a fun milestone from the beginning of my journey in software engineering.',
			pt: 'Clone desktop da interface da Netflix feito em Java e Maven — um marco nostálgico do início da minha jornada na engenharia de software.',
		},
		tags: ['Java', 'Maven', 'Desktop UI'],
	},
];
