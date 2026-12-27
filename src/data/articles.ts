import type { Locale } from './site';

export type ArticleBlock =
	| { type: 'heading'; text: string }
	| { type: 'paragraph'; text: string }
	| { type: 'list'; items: string[] }
	| { type: 'code'; language: string; code: string }
	| { type: 'callout'; title: string; text: string };

export interface LocalizedArticleContent {
	title: string;
	excerpt: string;
	readTime: string;
	dateLabel: string;
	blocks: ArticleBlock[];
}

export interface Article {
	slug: string;
	publishedAt: string;
	tags: string[];
	content: Record<Locale, LocalizedArticleContent>;
}

export const articles: Article[] = [
	{
		slug: 'microfrontends-module-federation-scale',
		publishedAt: '2026-10-12',
		tags: ['Microfrontends', 'React 19', 'Module Federation', 'Architecture'],
		content: {
			en: {
				title: 'Scaling Microfrontends with React 19 and Module Federation',
				excerpt:
					'Lessons from orchestrating modular front-ends in high-throughput operations: boundaries, shared dependencies, and avoiding distributed monolith traps.',
				readTime: '5 min read',
				dateLabel: 'Oct 2026',
				blocks: [
					{
						type: 'paragraph',
						text: 'Microfrontends rarely fail because of bundler configuration. They fail when team boundaries, runtime contracts, and shared state are left implicit. In operational platforms where dozens of workflows ship independently, clarity at the boundary matters far more than framework novelty.',
					},
					{
						type: 'heading',
						text: 'Treat remotes like versioned APIs, not folders',
					},
					{
						type: 'paragraph',
						text: 'When Module Federation makes importing a remote module feel as easy as a local import, it is tempting to leak internal types, store slices, or CSS assumptions across apps. Keeping the surface area small — explicit props, typed events, and zero implicit global state — allows remotes to evolve and deploy independently without breaking the host shell.',
					},
					{
						type: 'code',
						language: 'ts',
						code: `// Define explicit, versionable contracts between host and remote\nexport interface WorkflowRemoteProps {\n  warehouseId: string;\n  sessionToken: string;\n  onFlowComplete: (payload: { flowId: string; status: 'ok' | 'retry' }) => void;\n}`,
					},
					{
						type: 'heading',
						text: 'Keep the shared scope boring and strict',
					},
					{
						type: 'list',
						items: [
							'Share singleton runtime libraries (React, React DOM, router, design system tokens) with strict major-version alignment.',
							'Isolate domain logic and utility helpers inside each remote to avoid lockstep upgrades across squads.',
							'Pair Nx affected builds with contract tests so breaking changes surface in CI rather than production.',
						],
					},
					{
						type: 'callout',
						title: 'Rule of thumb',
						text: 'If two microfrontends must always be deployed together to avoid runtime breakage, they are not independent microfrontends yet — tighten the contract or merge them back into a single deployable unit.',
					},
				],
			},
			pt: {
				title: 'Escalando Microfrontends com React 19 e Module Federation',
				excerpt:
					'Lições práticas orquestrando front-ends modulares em operações críticas: fronteiras claras, dependências compartilhadas e como evitar o monólito distribuído.',
				readTime: '5 min de leitura',
				dateLabel: 'Out 2026',
				blocks: [
					{
						type: 'paragraph',
						text: 'Microfrontends raramente falham por causa da configuração do bundler. Eles falham quando fronteiras entre times, contratos de runtime e estado compartilhado ficam implícitos. Em plataformas operacionais onde dezenas de fluxos evoluem em paralelo, clareza nas interfaces importa muito mais do que qualquer novidade de framework.',
					},
					{
						type: 'heading',
						text: 'Trate remotes como APIs versionadas, não como pastas locais',
					},
					{
						type: 'paragraph',
						text: 'Quando o Module Federation torna importar um módulo remoto tão simples quanto um import local, surge a tentação de vazar tipos internos, slices de estado global ou suposições de CSS entre aplicações. Manter uma superfície pequena — props explícitas, eventos tipados e zero estado global implícito — garante deploys verdadeiramente independentes.',
					},
					{
						type: 'code',
						language: 'ts',
						code: `// Contratos explícitos e versionáveis entre host e remote\nexport interface WorkflowRemoteProps {\n  warehouseId: string;\n  sessionToken: string;\n  onFlowComplete: (payload: { flowId: string; status: 'ok' | 'retry' }) => void;\n}`,
					},
					{
						type: 'heading',
						text: 'Mantenha o escopo compartilhado previsível e enxuto',
					},
					{
						type: 'list',
						items: [
							'Compartilhe apenas singletons essenciais (React, React DOM, roteador e tokens do design system) com alinhamento estrito de versão.',
							'Isole regras de domínio e helpers dentro de cada remote para evitar upgrades travados entre squads.',
							'Combine builds afetados do Nx com testes de contrato para detectar quebras ainda no CI.',
						],
					},
					{
						type: 'callout',
						title: 'Regra prática',
						text: 'Se dois microfrontends precisam sempre subir juntos para não quebrar em produção, eles ainda não são independentes — reforce o contrato ou consolide-os em uma única unidade de deploy.',
					},
				],
			},
		},
	},
	{
		slug: 'ai-agents-developer-workflows',
		publishedAt: '2026-08-20',
		tags: ['AI Agents', 'Developer Tooling', 'Automation', 'Node.js'],
		content: {
			en: {
				title: 'Practical AI Agents for Engineering Workflows',
				excerpt:
					'Moving beyond chat prompts: designing deterministic guardrails, human-in-the-loop approvals, and repeatable automations for real engineering teams.',
				readTime: '4 min read',
				dateLabel: 'Aug 2026',
				blocks: [
					{
						type: 'paragraph',
						text: 'The biggest productivity jump with AI coding agents does not come from asking a model to write an entire feature from scratch. It comes from turning repetitive, well-scoped engineering chores — scaffolding modules, migrating deprecations, generating test baselines, auditing design system usage — into reliable workflows.',
					},
					{
						type: 'heading',
						text: 'Deterministic verification beats clever prompts',
					},
					{
						type: 'paragraph',
						text: 'An agent is only as trustworthy as its feedback loop. Whenever an agent proposes a change, wire it directly to TypeScript checks, ESLint rules, unit tests, and visual diffing. Let deterministic tools reject bad output before a human ever reviews the diff.',
					},
					{
						type: 'list',
						items: [
							'Constrain context: give agents clear repository instructions, architectural boundaries, and small task slices.',
							'Keep humans in the approval gate for production configuration, infrastructure, or public API changes.',
							'Measure time saved on review, not just lines of code generated — smaller, cleaner diffs always win.',
						],
					},
					{
						type: 'callout',
						title: 'Key takeaway',
						text: 'Treat AI tooling like any other piece of internal platform engineering: invest in observability, narrow permissions, and fast local feedback loops.',
					},
				],
			},
			pt: {
				title: 'Agentes de IA na Prática para Fluxos de Engenharia',
				excerpt:
					'Além do chat: desenhando guardrails determinísticos, aprovações human-in-the-loop e automações repetíveis para times de engenharia reais.',
				readTime: '4 min de leitura',
				dateLabel: 'Ago 2026',
				blocks: [
					{
						type: 'paragraph',
						text: 'O maior salto de produtividade com agentes de IA não vem de pedir para um modelo escrever uma feature inteira do zero. Ele vem de transformar tarefas repetitivas e bem delimitadas — scaffolding de módulos, migrações de APIs legadas, bases de testes e auditoria de design system — em workflows confiáveis.',
					},
					{
						type: 'heading',
						text: 'Verificação determinística supera prompts mirabolantes',
					},
					{
						type: 'paragraph',
						text: 'Um agente é tão confiável quanto o seu ciclo de feedback. Sempre que um agente propuser uma mudança, conecte a execução a checagens de TypeScript, regras de ESLint, testes unitários e validação visual. Deixe ferramentas determinísticas barrarem erros antes de qualquer revisão humana.',
					},
					{
						type: 'list',
						items: [
							'Delimite o contexto: forneça instruções claras do repositório, fronteiras arquiteturais e tarefas bem fatiadas.',
							'Mantenha aprovação humana para mudanças de infraestrutura, configuração de produção ou APIs públicas.',
							'Meça o tempo economizado na revisão, não linhas geradas — diffs menores e mais limpos sempre vencem.',
						],
					},
					{
						type: 'callout',
						title: 'Ponto-chave',
						text: 'Trate ferramentas de IA como qualquer produto de engenharia de plataforma: invista em observabilidade, permissões restritas e feedback rápido.',
					},
				],
			},
		},
	},
	{
		slug: 'design-systems-monorepo-governance',
		publishedAt: '2026-05-14',
		tags: ['Design Systems', 'Storybook', 'Nx', 'TypeScript'],
		content: {
			en: {
				title: 'Design System Governance in Multi-Team Monorepos',
				excerpt:
					'How to balance component consistency with product velocity using semantic tokens, Storybook documentation, and predictable release tracks.',
				readTime: '4 min read',
				dateLabel: 'May 2026',
				blocks: [
					{
						type: 'paragraph',
						text: 'A design system stops scaling the moment every product team feels forced to fork a button or bypass tokens to hit a deadline. Good governance is not about saying "no" — it is about making the consistent path the fastest path.',
					},
					{
						type: 'heading',
						text: 'Separate primitives, patterns, and domain components',
					},
					{
						type: 'list',
						items: [
							'Primitives (tokens, spacing, typography, focus rings) should stay rock-solid and rarely break.',
							'Composite patterns (modals, command palettes, data tables) benefit from composition APIs over dozens of boolean flags.',
							'Domain-specific widgets belong close to the squad until at least two teams genuinely need them.',
						],
					},
					{
						type: 'paragraph',
						text: 'Pairing Storybook stories with accessibility checks and strict TypeScript props turns documentation into an executable contract. When engineers can inspect states, keyboard behavior, and dark/light tokens in seconds, adoption happens naturally.',
					},
				],
			},
			pt: {
				title: 'Governança de Design Systems em Monorepos Multi-time',
				excerpt:
					'Como equilibrar consistência visual com velocidade de produto usando tokens semânticos, Storybook e trilhas previsíveis de evolução.',
				readTime: '4 min de leitura',
				dateLabel: 'Mai 2026',
				blocks: [
					{
						type: 'paragraph',
						text: 'Um design system deixa de escalar no momento em que os times de produto sentem necessidade de duplicar componentes ou burlar tokens para cumprir um prazo. Boa governança não é sobre dizer "não" — é sobre fazer o caminho consistente ser o caminho mais rápido.',
					},
					{
						type: 'heading',
						text: 'Separe primitivos, padrões e componentes de domínio',
					},
					{
						type: 'list',
						items: [
							'Primitivos (tokens, espaçamentos, tipografia, estados de foco) precisam ser extremamente estáveis.',
							'Padrões compostos (modais, command palettes, tabelas) escalam melhor com composição do que com dezenas de flags booleanas.',
							'Widgets específicos de negócio devem morar perto da squad até que pelo menos dois times precisem deles de verdade.',
						],
					},
					{
						type: 'paragraph',
						text: 'Combinar stories no Storybook com checagens de acessibilidade e tipagem estrita em TypeScript transforma documentação em contrato executável. Quando o time consegue inspecionar estados, teclado e temas claro/escuro em segundos, a adoção acontece naturalmente.',
					},
				],
			},
		},
	},
];

export function getArticleBySlug(slug: string): Article | undefined {
	return articles.find((article) => article.slug === slug);
}
