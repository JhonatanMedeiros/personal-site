export type Locale = 'en' | 'pt';

export const DEFAULT_LOCALE: Locale = 'en';

export interface NavItem {
	id: 'home' | 'about' | 'projects' | 'writing' | 'resume';
	name: string;
	href: string;
}

export interface ExperienceItem {
	company: string;
	role: string;
	period: string;
	location?: string;
	current?: boolean;
	description?: string;
	bullets?: string[];
	highlights?: string[];
}

export interface SkillGroup {
	category: string;
	items: string[];
}

export interface SpecialtyItem {
	id: string;
	title: string;
	description: string;
	tags: string[];
}

export interface Dictionary {
	meta: {
		homeTitle: string;
		aboutTitle: string;
		projectsTitle: string;
		writingTitle: string;
		resumeTitle: string;
		notFoundTitle: string;
	};
	nav: {
		ariaLabel: string;
		mobileAriaLabel: string;
		footerAriaLabel: string;
		toggleTheme: string;
		toggleLanguage: string;
		openCommandPalette: string;
		openMenu: string;
		closeMenu: string;
		downloadCvPdf: string;
		items: NavItem[];
	};
	command: {
		placeholder: string;
		empty: string;
		navigationGroup: string;
		actionsGroup: string;
		linksGroup: string;
		copyEmail: string;
		copiedEmail: string;
		downloadCv: string;
		toggleTheme: string;
		switchLanguage: string;
		hintNavigate: string;
		hintSelect: string;
		hintClose: string;
	};
	copyEmail: {
		label: string;
		copied: string;
		ariaLabel: string;
	};
	footer: {
		location: string;
		emailLabel: string;
		downloadCvLabel: string;
	};
	home: {
		roleBadge: string;
		locationShort: string;
		headline: string;
		viewResume: string;
		downloadCv: string;
		statsAriaLabel: string;
		stats: ReadonlyArray<{ value: string; label: string }>;
		focusEyebrow: string;
		focusHeading: string;
		aboutLink: string;
		specialties: SpecialtyItem[];
		projectsEyebrow: string;
		projectsHeading: string;
		allProjectsLink: string;
		writingEyebrow: string;
		writingHeading: string;
		allWritingLink: string;
	};
	about: {
		eyebrow: string;
		title: string;
		lead: string;
		currentRoleLabel: string;
		currentRoleValue: string;
		locationLabel: string;
		locationValue: string;
		languagesLabel: string;
		languages: ReadonlyArray<{ name: string; level: string }>;
		paragraphs: string[];
		exploreResume: string;
		getInTouch: string;
		stackEyebrow: string;
		stackHeading: string;
		skillGroups: SkillGroup[];
	};
	projects: {
		eyebrow: string;
		title: string;
		subtitle: string;
		caseStudiesHeading: string;
		openSourceHeading: string;
		viewCode: string;
		liveDemo: string;
		githubCta: string;
	};
	writing: {
		eyebrow: string;
		title: string;
		subtitle: string;
		readArticle: string;
		backToWriting: string;
		publishedLabel: string;
	};
	resume: {
		eyebrow: string;
		title: string;
		subtitle: string;
		downloadPdf: string;
		printButton: string;
		experienceHeading: string;
		currentBadge: string;
		educationHeading: string;
		certificationsHeading: string;
		experience: ExperienceItem[];
		education: {
			institution: string;
			degree: string;
			period: string;
		};
		certifications: string[];
	};
	notFound: {
		eyebrow: string;
		title: string;
		description: string;
		backHome: string;
	};
}

export const siteConfig = {
	url: 'https://www.jhonatanmedeiros.dev',
	name: 'Jhonatan Medeiros',
	shortName: 'JM',
	fullName: 'Jhonatan de Medeiros',
	role: 'Senior Software Engineer',
	company: 'Mercado Livre',
	description:
		'Portfolio of Jhonatan de Medeiros, Senior Software Engineer at Mercado Livre based in Florianópolis, specializing in microfrontends, React, TypeScript, Angular, Node.js, and design systems.',
	email: 'jhonatan.medeiros02@gmail.com',
	profileImage: '/profile.jpg',
	cv: '/cv-en.pdf',
	cvByLocale: {
		en: '/cv-en.pdf',
		pt: '/cv.pdf',
	} satisfies Record<Locale, string>,
	social: {
		github: 'https://github.com/JhonatanMedeiros',
		linkedin: 'https://linkedin.com/in/jhonatan-hardt-de-medeiros',
	},
} as const;

export const dictionaries: Record<Locale, Dictionary> = {
	en: {
		meta: {
			homeTitle: `${siteConfig.fullName} — ${siteConfig.role}`,
			aboutTitle: `About | ${siteConfig.fullName}`,
			projectsTitle: `Projects | ${siteConfig.fullName}`,
			writingTitle: `Writing | ${siteConfig.fullName}`,
			resumeTitle: `Resume | ${siteConfig.fullName}`,
			notFoundTitle: `404 | ${siteConfig.fullName}`,
		},
		nav: {
			ariaLabel: 'Main navigation',
			mobileAriaLabel: 'Mobile menu',
			footerAriaLabel: 'Footer navigation',
			toggleTheme: 'Toggle light and dark theme',
			toggleLanguage: 'Switch language',
			openCommandPalette: 'Open command menu (⌘K)',
			openMenu: 'Open menu',
			closeMenu: 'Close menu',
			downloadCvPdf: 'Download CV (PDF)',
			items: [
				{ id: 'home', name: 'Home', href: '/' },
				{ id: 'about', name: 'About', href: '/about' },
				{ id: 'projects', name: 'Projects', href: '/projects' },
				{ id: 'writing', name: 'Writing', href: '/writing' },
				{ id: 'resume', name: 'Resume', href: '/resume' },
			],
		},
		command: {
			placeholder: 'Type a command or search...',
			empty: 'No matching commands found.',
			navigationGroup: 'Navigation',
			actionsGroup: 'Quick Actions',
			linksGroup: 'Links',
			copyEmail: 'Copy email address',
			copiedEmail: 'Email copied to clipboard',
			downloadCv: 'Download CV (EN PDF)',
			toggleTheme: 'Toggle light / dark theme',
			switchLanguage: 'Switch language to Português',
			hintNavigate: 'Navigate',
			hintSelect: 'Select',
			hintClose: 'Close',
		},
		copyEmail: {
			label: 'Copy email',
			copied: 'Copied!',
			ariaLabel: 'Copy email address to clipboard',
		},
		footer: {
			location: 'Florianópolis, SC · Brazil',
			emailLabel: 'Copy email address',
			downloadCvLabel: 'Download resume as PDF',
		},
		home: {
			roleBadge: 'Senior Software Engineer @ Mercado Livre',
			locationShort: 'Florianópolis, BR',
			headline:
				'Senior Software Engineer at Mercado Livre, building microfrontends, design systems, and AI developer tooling for the Lego warehouse orchestration platform at Mercado Envios.',
			viewResume: 'View resume',
			downloadCv: 'Download CV',
			statsAriaLabel: 'Career highlights',
			stats: [
				{ value: '9+ years', label: 'Web & Front-end Engineering' },
				{ value: 'Mercado Livre', label: 'Senior SWE · Lego Platform' },
				{ value: 'Scale & AI', label: 'Microfrontends, Design Systems & AI' },
			],
			focusEyebrow: 'Focus areas',
			focusHeading: 'Front-end engineering with a systems mindset',
			aboutLink: 'About my journey',
			specialties: [
				{
					id: '01',
					title: 'Microfrontends & Design Systems',
					description:
						'Modular front-end architecture at scale, shared component libraries, and monorepos powering mission-critical workflows in real time.',
					tags: ['React 19', 'TypeScript', 'Module Federation', 'Nx', 'Storybook'],
				},
				{
					id: '02',
					title: 'AI Tooling & Automation',
					description:
						'Building AI agents, automated workflows, and internal developer tooling to accelerate engineering velocity across the ecosystem.',
					tags: ['AI Agents', 'Node.js', 'Automation', 'Lerna', 'Rollup'],
				},
				{
					id: '03',
					title: 'Web Architecture & GeoData',
					description:
						'Deep technical leadership background with Angular, territorial governance platforms, and high-performance geospatial interfaces.',
					tags: ['Angular', 'OpenLayers', 'Leaflet', 'GraphQL'],
				},
				{
					id: '04',
					title: 'Quality, Testing & Delivery',
					description:
						'Production reliability backed by automated testing, containerization, and continuous integration and delivery pipelines.',
					tags: ['Jest', 'Docker', 'CI/CD', 'AWS'],
				},
			],
			projectsEyebrow: 'Selected projects',
			projectsHeading: 'Open source & side builds',
			allProjectsLink: 'All projects',
			writingEyebrow: 'Writing',
			writingHeading: 'Engineering notes',
			allWritingLink: 'All notes',
		},
		about: {
			eyebrow: '01 / About',
			title: 'About me',
			lead: 'From experimenting with Java at 15 to engineering mission-critical web platforms at scale at Mercado Livre.',
			currentRoleLabel: 'Current role',
			currentRoleValue: 'Senior Software Engineer at Mercado Livre',
			locationLabel: 'Location',
			locationValue: 'Florianópolis, SC · Brazil',
			languagesLabel: 'Languages',
			languages: [
				{ name: 'Portuguese', level: 'Native' },
				{ name: 'English', level: 'Professional Working' },
			],
			paragraphs: [
				'My journey in software development began at age 15 when I first explored Java. Soon after, I expanded into PHP and discovered the versatility of JavaScript in the browser.',
				'Over the years, I dove deep into AngularJS, Ionic, and Apache Cordova, later leading migrations to modern Angular while building strong foundations in TypeScript and reactive programming with RxJS. For more than six years at 4Asset, I served as Front-end Tech Lead designing scalable territorial governance systems and geospatial applications.',
				'Today, I work as a Senior Software Engineer at Mercado Livre in Florianópolis on the Lego platform — a warehouse workflow orchestration system bridging physical operations and digital workflows across Mercado Envios/Fulfillment distribution centers. My work spans microfrontends with React 19 and Module Federation, design system evolution, and AI-powered automation tooling for developers.',
			],
			exploreResume: 'Explore full resume',
			getInTouch: 'Copy email',
			stackEyebrow: 'Stack & Technologies',
			stackHeading: 'Tools I work with every day',
			skillGroups: [
				{
					category: 'Front-end & UI',
					items: [
						'React 19',
						'TypeScript',
						'Angular',
						'JavaScript',
						'RxJS',
						'Storybook',
						'Design Systems',
						'Web Components',
						'HTML & SCSS',
					],
				},
				{
					category: 'Architecture & Microfrontends',
					items: [
						'Module Federation',
						'Nx Monorepos',
						'Lerna',
						'Rollup',
						'Redux',
						'AI & Automation',
					],
				},
				{
					category: 'Back-end, APIs & GeoData',
					items: ['Node.js', 'GraphQL', 'REST APIs', 'OpenLayers', 'Leaflet', 'GeoJSON'],
				},
				{
					category: 'Quality & DevOps',
					items: [
						'Jest',
						'Karma & Jasmine',
						'Docker',
						'Docker Compose',
						'CI/CD',
						'Jenkins',
						'AWS',
						'Git',
					],
				},
			],
		},
		projects: {
			eyebrow: '02 / Projects',
			title: 'Selected Work & Open Source',
			subtitle:
				'High-level architecture highlights from production platforms alongside personal open-source projects.',
			caseStudiesHeading: 'Production Platforms',
			openSourceHeading: 'Open Source & Experiments',
			viewCode: 'Source',
			liveDemo: 'Live',
			githubCta: 'Explore all repositories on GitHub',
		},
		writing: {
			eyebrow: '03 / Writing',
			title: 'Engineering Notes',
			subtitle:
				'Concise write-ups on microfrontends, design systems, and practical AI tooling in day-to-day software engineering.',
			readArticle: 'Read note',
			backToWriting: 'Back to all notes',
			publishedLabel: 'Published',
		},
		resume: {
			eyebrow: '04 / Resume',
			title: 'Experience & Education',
			subtitle:
				'Career timeline across web engineering, front-end architecture, and technical leadership.',
			downloadPdf: 'Download PDF',
			printButton: 'Print',
			experienceHeading: 'Work Experience',
			currentBadge: 'Current',
			educationHeading: 'Education',
			certificationsHeading: 'Certifications & Events',
			experience: [
				{
					company: 'Mercado Livre',
					role: 'Senior Software Engineer',
					period: 'Dec 2025 — Present',
					location: 'Florianópolis, Brazil',
					current: true,
					description:
						'Working on the Lego platform — a warehouse workflow orchestration system connecting physical operations with digital workflows through modular components, used daily across Mercado Envios/Fulfillment distribution centers.',
					bullets: [
						'Developing microfrontends with React 19, Nx, Lerna, Rollup, and Module Federation',
						'Evolving the shared design system across teams',
						'Building AI and automation tooling to accelerate development across the ecosystem',
					],
					highlights: [
						'TypeScript',
						'React 19',
						'Node.js',
						'Nx',
						'Lerna',
						'Rollup',
						'Module Federation',
						'Jest',
						'Storybook',
					],
				},
				{
					company: '4Asset',
					role: 'Tech Lead — Front-end',
					period: 'Mar 2019 — Nov 2025',
					location: 'Florianópolis, Brazil',
					description:
						'Front-end Tech Lead specializing in scalable solutions for territorial governance. Leveraging mapping frameworks and geospatial data integration, I led the development of systems that increased efficiency and accuracy in territory management across multidisciplinary teams.',
					highlights: [
						'Angular 18',
						'TypeScript',
						'Nx',
						'Node.js',
						'GraphQL',
						'OpenLayers',
						'Leaflet',
						'GeoJSON',
						'Redux',
						'Docker',
						'AWS',
					],
				},
				{
					company: 'Self-employed',
					role: 'Freelance Web Developer',
					period: 'Apr 2018 — Aug 2024',
					location: 'Florianópolis, Brazil',
					description:
						'End-to-end delivery of custom web applications, modern user interfaces, and front-end/full-stack solutions for independent clients.',
					highlights: ['TypeScript', 'Angular', 'Node.js', 'Docker'],
				},
				{
					company: 'Delinea — Tecnologia Educacional',
					role: 'Front-end Developer',
					period: 'Aug 2017 — Mar 2019',
					location: 'Florianópolis, Brazil',
					description:
						'Developed web applications in the EdTech sector, focusing on front-end architecture, responsive interfaces, and continuous integration pipelines.',
					highlights: ['Angular 4', 'TypeScript', 'JavaScript', 'HTML/CSS', 'CI/CD', 'Jenkins', 'AWS'],
				},
				{
					company: 'myFid',
					role: 'Web Developer',
					period: 'Dec 2016 — Jul 2017',
					location: 'Florianópolis, Brazil',
					description:
						'Built web and hybrid mobile applications with end-to-end automated testing and continuous integration.',
					highlights: ['Ionic', 'AngularJS', 'TypeScript', 'JavaScript', 'Protractor', 'Jenkins'],
				},
			],
			education: {
				institution: 'Universidade Estácio de Sá',
				degree: "Bachelor's Degree in Information Systems Management",
				period: '2016 — 2019',
			},
			certifications: [
				'Taskmaster: Automating Development Tasks with AI Agents',
				'Node.js Fundamentals',
				'Vueconf.US 2021',
				'Building Web Applications with Modern Angular (4, 5 & 6)',
			],
		},
		notFound: {
			eyebrow: 'Error 404',
			title: 'Page not found',
			description: 'The page you tried to access does not exist or has been moved.',
			backHome: 'Back to home',
		},
	},
	pt: {
		meta: {
			homeTitle: `${siteConfig.fullName} — ${siteConfig.role}`,
			aboutTitle: `Sobre | ${siteConfig.fullName}`,
			projectsTitle: `Projetos | ${siteConfig.fullName}`,
			writingTitle: `Artigos | ${siteConfig.fullName}`,
			resumeTitle: `Currículo | ${siteConfig.fullName}`,
			notFoundTitle: `404 | ${siteConfig.fullName}`,
		},
		nav: {
			ariaLabel: 'Navegação principal',
			mobileAriaLabel: 'Menu mobile',
			footerAriaLabel: 'Links do rodapé',
			toggleTheme: 'Alternar tema claro e escuro',
			toggleLanguage: 'Alternar idioma',
			openCommandPalette: 'Abrir menu de comandos (⌘K)',
			openMenu: 'Abrir menu',
			closeMenu: 'Fechar menu',
			downloadCvPdf: 'Baixar CV (PDF)',
			items: [
				{ id: 'home', name: 'Início', href: '/' },
				{ id: 'about', name: 'Sobre', href: '/about' },
				{ id: 'projects', name: 'Projetos', href: '/projects' },
				{ id: 'writing', name: 'Artigos', href: '/writing' },
				{ id: 'resume', name: 'Currículo', href: '/resume' },
			],
		},
		command: {
			placeholder: 'Digite um comando ou pesquise...',
			empty: 'Nenhum comando encontrado.',
			navigationGroup: 'Navegação',
			actionsGroup: 'Ações rápidas',
			linksGroup: 'Links',
			copyEmail: 'Copiar endereço de e-mail',
			copiedEmail: 'E-mail copiado!',
			downloadCv: 'Baixar CV (PDF PT)',
			toggleTheme: 'Alternar tema claro / escuro',
			switchLanguage: 'Mudar idioma para English',
			hintNavigate: 'Navegar',
			hintSelect: 'Selecionar',
			hintClose: 'Fechar',
		},
		copyEmail: {
			label: 'Copiar e-mail',
			copied: 'Copiado!',
			ariaLabel: 'Copiar endereço de e-mail',
		},
		footer: {
			location: 'Florianópolis, SC · Brasil',
			emailLabel: 'Copiar endereço de e-mail',
			downloadCvLabel: 'Baixar currículo em PDF',
		},
		home: {
			roleBadge: 'Senior Software Engineer @ Mercado Livre',
			locationShort: 'Florianópolis, BR',
			headline:
				'Senior Software Engineer no Mercado Livre, construindo microfrontends, design systems e ferramentas de IA para a plataforma Lego do Mercado Envios.',
			viewResume: 'Ver currículo',
			downloadCv: 'Baixar CV',
			statsAriaLabel: 'Destaques profissionais',
			stats: [
				{ value: '9+ anos', label: 'Engenharia Web & Front-end' },
				{ value: 'Mercado Livre', label: 'Senior SWE · Plataforma Lego' },
				{ value: 'Scale & AI', label: 'Microfrontends, Design Systems & IA' },
			],
			focusEyebrow: 'Áreas de foco',
			focusHeading: 'Engenharia front-end com visão de sistema',
			aboutLink: 'Sobre minha trajetória',
			specialties: [
				{
					id: '01',
					title: 'Microfrontends & Design Systems',
					description:
						'Arquitetura modular em larga escala, bibliotecas de componentes e monorepos que conectam times e operações críticas em tempo real.',
					tags: ['React 19', 'TypeScript', 'Module Federation', 'Nx', 'Storybook'],
				},
				{
					id: '02',
					title: 'Ferramentas de IA & Automação',
					description:
						'Criação de agentes de IA, fluxos automatizados e developer tooling para acelerar entregas e elevar a produtividade do ecossistema.',
					tags: ['AI Agents', 'Node.js', 'Automação', 'Lerna', 'Rollup'],
				},
				{
					id: '03',
					title: 'Arquitetura Web & GeoDados',
					description:
						'Experiência consolidada em liderança técnica com Angular, plataformas de governança territorial e interfaces geoespaciais complexas.',
					tags: ['Angular', 'OpenLayers', 'Leaflet', 'GraphQL'],
				},
				{
					id: '04',
					title: 'Qualidade, Testes & Entrega',
					description:
						'Confiabilidade em produção com testes automatizados, conteinerização e pipelines de integração e entrega contínua.',
					tags: ['Jest', 'Docker', 'CI/CD', 'AWS'],
				},
			],
			projectsEyebrow: 'Projetos em destaque',
			projectsHeading: 'Open source & experimentos',
			allProjectsLink: 'Todos os projetos',
			writingEyebrow: 'Artigos',
			writingHeading: 'Notas de engenharia',
			allWritingLink: 'Todos os artigos',
		},
		about: {
			eyebrow: '01 / Sobre',
			title: 'Sobre mim',
			lead: 'Da curiosidade com Java aos 15 anos à engenharia de plataformas críticas em larga escala no Mercado Livre.',
			currentRoleLabel: 'Atuação atual',
			currentRoleValue: 'Senior Software Engineer no Mercado Livre',
			locationLabel: 'Localização',
			locationValue: 'Florianópolis, SC · Brasil',
			languagesLabel: 'Idiomas',
			languages: [
				{ name: 'Português', level: 'Nativo' },
				{ name: 'Inglês', level: 'Profissional / Técnico' },
			],
			paragraphs: [
				'A minha jornada na programação começou aos 15 anos, quando me aventurei no universo do Java. Pouco tempo depois, expandi meus horizontes para o PHP e descobri o poder do JavaScript no navegador.',
				'Ao longo dos anos, mergulhei no ecossistema AngularJS, Ionic e Apache Cordova, acompanhando a evolução para o Angular moderno, conduzindo migrações estratégicas e consolidando minha base em TypeScript e RxJS. Durante mais de seis anos na 4Asset, atuei como Tech Lead Front-end liderando sistemas escaláveis de governança territorial e dados geoespaciais.',
				'Hoje atuo como Senior Software Engineer no Mercado Livre, em Florianópolis, na plataforma Lego — um sistema de orquestração de fluxos de warehouse usado diariamente nos centros de distribuição do Mercado Envios/Fulfillment. Trabalho no desenvolvimento de microfrontends com React 19 e Module Federation, evolução do design system e criação de ferramentas de IA e automação para o ecossistema de engenharia.',
			],
			exploreResume: 'Explorar currículo completo',
			getInTouch: 'Copiar e-mail',
			stackEyebrow: 'Stack & Tecnologias',
			stackHeading: 'Ferramentas com que trabalho no dia a dia',
			skillGroups: [
				{
					category: 'Front-end & UI',
					items: [
						'React 19',
						'TypeScript',
						'Angular',
						'JavaScript',
						'RxJS',
						'Storybook',
						'Design Systems',
						'Web Components',
						'HTML & SCSS',
					],
				},
				{
					category: 'Arquitetura & Microfrontends',
					items: [
						'Module Federation',
						'Nx Monorepos',
						'Lerna',
						'Rollup',
						'Redux',
						'AI & Automação',
					],
				},
				{
					category: 'Back-end, APIs & GeoDados',
					items: ['Node.js', 'GraphQL', 'REST APIs', 'OpenLayers', 'Leaflet', 'GeoJSON'],
				},
				{
					category: 'Qualidade & DevOps',
					items: [
						'Jest',
						'Karma & Jasmine',
						'Docker',
						'Docker Compose',
						'CI/CD',
						'Jenkins',
						'AWS',
						'Git',
					],
				},
			],
		},
		projects: {
			eyebrow: '02 / Projetos',
			title: 'Projetos & Open Source',
			subtitle:
				'Destaques de arquitetura em plataformas de produção ao lado de projetos open source e experimentos pessoais.',
			caseStudiesHeading: 'Plataformas em Produção',
			openSourceHeading: 'Open Source & Experimentos',
			viewCode: 'Código',
			liveDemo: 'Demo',
			githubCta: 'Ver todos os repositórios no GitHub',
		},
		writing: {
			eyebrow: '03 / Artigos',
			title: 'Notas de Engenharia',
			subtitle:
				'Textos objetivos sobre microfrontends, design systems e ferramentas práticas de IA no dia a dia de engenharia.',
			readArticle: 'Ler nota',
			backToWriting: 'Voltar para artigos',
			publishedLabel: 'Publicado em',
		},
		resume: {
			eyebrow: '04 / Currículo',
			title: 'Experiência & Formação',
			subtitle:
				'Trajetória profissional em desenvolvimento web, arquitetura front-end e liderança técnica.',
			downloadPdf: 'Baixar PDF',
			printButton: 'Imprimir',
			experienceHeading: 'Experiência Profissional',
			currentBadge: 'Atual',
			educationHeading: 'Formação Acadêmica',
			certificationsHeading: 'Certificações & Eventos',
			experience: [
				{
					company: 'Mercado Livre',
					role: 'Senior Software Engineer',
					period: 'dezembro de 2025 — Atual',
					location: 'Florianópolis, SC',
					current: true,
					description:
						'Atuo na plataforma Lego — sistema de orquestração de fluxos de warehouse que conecta o mundo físico com workflows digitais por meio de componentes modulares, usada diariamente nos centros de distribuição do Mercado Envios/Fulfillment.',
					bullets: [
						'Desenvolvimento de microfrontends com React 19, Nx, Lerna, Rollup e Module Federation',
						'Evolução contínua do design system compartilhado',
						'Criação de ferramentas de IA e automação para acelerar o desenvolvimento no ecossistema',
					],
					highlights: [
						'TypeScript',
						'React 19',
						'Node.js',
						'Nx',
						'Lerna',
						'Rollup',
						'Module Federation',
						'Jest',
						'Storybook',
					],
				},
				{
					company: '4Asset',
					role: 'Tech Lead — Front-end',
					period: 'março de 2019 — novembro de 2025',
					location: 'Florianópolis, SC',
					description:
						'Atuei como Líder Técnico de Desenvolvimento Front-end especializado em soluções escaláveis para a governança territorial. Com expertise em frameworks de mapeamento e integração de dados geoespaciais, liderei o desenvolvimento de sistemas voltados à eficiência e precisão na gestão de territórios, colaborando de forma interdisciplinar com diversas áreas da equipe.',
					highlights: [
						'Angular 18',
						'TypeScript',
						'Nx',
						'Node.js',
						'GraphQL',
						'OpenLayers',
						'Leaflet',
						'GeoJSON',
						'Redux',
						'Docker',
						'AWS',
					],
				},
				{
					company: 'Autônomo',
					role: 'Desenvolvedor Web Freelancer',
					period: 'abril de 2018 — agosto de 2024',
					location: 'Florianópolis, SC',
					description:
						'Desenvolvimento sob demanda de aplicações web, interfaces modernas e soluções front-end e full-stack para clientes diversos.',
					highlights: ['TypeScript', 'Angular', 'Node.js', 'Docker'],
				},
				{
					company: 'Delinea — Tecnologia Educacional',
					role: 'Desenvolvedor Front-end',
					period: 'agosto de 2017 — março de 2019',
					location: 'Florianópolis, SC',
					description:
						'Desenvolvimento de aplicações web na área da educação, atuando com arquitetura front-end, estilização responsiva e pipelines de integração contínua.',
					highlights: ['Angular 4', 'TypeScript', 'JavaScript', 'HTML/CSS', 'CI/CD', 'Jenkins', 'AWS'],
				},
				{
					company: 'myFid',
					role: 'Desenvolvedor Web',
					period: 'dezembro de 2016 — julho de 2017',
					location: 'Florianópolis, SC',
					description:
						'Desenvolvimento de aplicações web e híbridas com testes automatizados e integração contínua.',
					highlights: ['Ionic', 'AngularJS', 'TypeScript', 'JavaScript', 'Protractor', 'Jenkins'],
				},
			],
			education: {
				institution: 'Universidade Estácio de Sá',
				degree: 'Bacharelado em Gestão de Sistemas de Informação',
				period: '2016 — 2019',
			},
			certifications: [
				'Taskmaster: Automatizando tarefas de desenvolvimento com Agentes de IA',
				'Fundamentos do Node.js',
				'Vueconf.US 2021',
				'Construindo Aplicações Web Com o Novo Angular (4, 5 e 6)',
			],
		},
		notFound: {
			eyebrow: 'Erro 404',
			title: 'Página não encontrada',
			description: 'O endereço que você tentou acessar não existe ou foi movido.',
			backHome: 'Voltar para o início',
		},
	},
};
