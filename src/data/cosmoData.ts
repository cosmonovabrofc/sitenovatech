export interface Dilemma {
  id: string;
  shortQuestion: string;
  shortQuestion_en: string;
  shortQuestion_es: string;
  tagline: string;
  tagline_en: string;
  tagline_es: string;
  iconName: string;
  diagnosis: string;
  diagnosis_en: string;
  diagnosis_es: string;
  strategicAction: string;
  strategicAction_en: string;
  strategicAction_es: string;
  recommendedPackageId: 'pulso' | 'sinergia' | 'premium';
  recommendedPackageName: string;
  recommendedPackageName_en: string;
  recommendedPackageName_es: string;
  whyThisPackage: string;
  whyThisPackage_en: string;
  whyThisPackage_es: string;
}

export interface PackagePlan {
  id: 'pulso' | 'sinergia' | 'premium';
  name: string;
  name_en: string;
  name_es: string;
  tagline: string;
  tagline_en: string;
  tagline_es: string;
  price: number;
  period: string;
  period_en: string;
  period_es: string;
  badge?: string;
  badge_en?: string;
  badge_es?: string;
  highlight?: boolean;
  googleEmpresaUpdates: number; // por semana
  googleEmpresaTotal: number;
  youtubeShortsWeekly: number;
  youtubeLongVideosTotal: number;
  instagramPostsWeekly: number;
  facebookPostsWeekly: number;
  mediaImages: number;
  mediaVideos: number;
  domainIncluded: string;
  domainIncluded_en: string;
  domainIncluded_es: string;
  methodology: string;
  methodology_en: string;
  methodology_es: string;
  features: string[];
  features_en: string[];
  features_es: string[];
}

export interface AddonPlan {
  id: 'impulso' | 'convergencia' | 'horizonte';
  name: string;
  name_en: string;
  name_es: string;
  price: number;
  extraDomains: string;
  extraDomains_en: string;
  extraDomains_es: string;
  extraPostsWeeklyPerNetwork: number;
  extraGoogleUpdatesWeekly: number;
  extraImages: number;
  extraVideos: number;
  description: string;
  description_en: string;
  description_es: string;
}

export const DILEMMAS: Dilemma[] = [
  {
    id: 'trava-1',
    shortQuestion: 'Alinhar equipe e propósito inegociável',
    shortQuestion_en: 'Align team and non-negotiable purpose',
    shortQuestion_es: 'Alinear equipo y propósito innegociable',
    tagline: 'Foco em Visão Institucional, Cultura e Posicionamento de Longo Prazo',
    tagline_en: 'Focus on Institutional Vision, Culture and Long-Term Positioning',
    tagline_es: 'Enfoque en Visión Institucional, Cultura y Posicionamiento a Largo Plazo',
    iconName: 'Compass',
    diagnosis:
      'Sua empresa pode até ter um produto de ouro, mas se a equipe não fala a mesma língua e sua comunicação soa genérica na praça, o cliente sente a insegurança no ar. Sem posicionamento claro, vira leilão de preço.',
    diagnosis_en:
      'Your business may have a gold-standard product, but if the team does not speak the same language and your messaging sounds generic, prospects sense hesitation. Without clear positioning, you get dragged into price wars.',
    diagnosis_es:
      'Su empresa puede tener un producto de oro, pero si el equipo no habla el mismo idioma y su comunicación suena genérica, el cliente percibe la duda. Sin posicionamiento claro, todo se vuelve una subasta de precios.',
    strategicAction:
      'Construção de uma identidade firme e respeitada: canal oficial no YouTube com vídeo de apresentação de alto calibre e presença consistente no Google e Instagram com autoridade corporativa.',
    strategicAction_en:
      'Building a steadfast, respected identity: official YouTube channel with a high-caliber presentation video, alongside consistent presence on Google and Instagram with corporate authority.',
    strategicAction_es:
      'Construcción de una identidad firme y respetada: canal oficial de YouTube con video institucional de alto nivel y presencia consistente en Google e Instagram con autoridad corporativa.',
    recommendedPackageId: 'sinergia',
    recommendedPackageName: 'Sinergia 21',
    recommendedPackageName_en: 'Synergy 21',
    recommendedPackageName_es: 'Sinergia 21',
    whyThisPackage:
      'O Sinergia 21 equilibra Google Empresa, presença no YouTube e Instagram programado para consolidar sua reputação sem forçar a barra.',
    whyThisPackage_en:
      'Sinergia 21 balances Google Business, YouTube presence, and scheduled Instagram posts to establish authority seamlessly.',
    whyThisPackage_es:
      'Sinergia 21 equilibra Google Empresa, presencia en YouTube e Instagram programado para consolidar su reputación de forma natural.',
  },
  {
    id: 'trava-2',
    shortQuestion: 'Cortar custos, destravar gargalos e faturar rápido',
    shortQuestion_en: 'Cut costs, unlock bottlenecks, and drive fast revenue',
    shortQuestion_es: 'Cortar costos, destrabar cuellos de botella y facturar rápido',
    tagline: 'Foco em Eficiência Operacional, Eliminação de Desperdício e Tração Imediata',
    tagline_en: 'Focus on Operational Efficiency, Eliminating Waste, and Immediate Traction',
    tagline_es: 'Enfoque en Eficiencia Operativa, Eliminación de Desperdicio y Tracción Inmediata',
    iconName: 'TrendingUp',
    diagnosis:
      'Chega de queimar dinheiro com promessas mirabolantes e posts fofos que não trazem ninguém pro caixa. O que você precisa é ser encontrado na hora exata por quem já está com a carteira na mão procurando o seu serviço.',
    diagnosis_en:
      'Stop burning money on overhyped promises and cute social posts that bring zero revenue. What you need is to be found right when prospects with open wallets are searching for your service.',
    diagnosis_es:
      'Basta de quemar dinero con promesas exageradas y publicaciones que no traen ventas. Lo que necesita es que lo encuentren en el momento exacto quienes ya buscan activamente su servicio.',
    strategicAction:
      'Foco cirúrgico em quem já quer comprar: Google Empresa otimizado no topo da sua região, indexação técnica impecável e vídeos rápidos no YouTube mostrando sua solução em ação.',
    strategicAction_en:
      'Surgical focus on high-intent buyers: Google Business optimized at the top of your local area, technical indexing, and fast YouTube videos demonstrating your solution in action.',
    strategicAction_es:
      'Enfoque quirúrgico en compradores con alta intención: Google Empresa optimizado en la cima de su región, indexación técnica y videos ágiles en YouTube mostrando su solución.',
    recommendedPackageId: 'pulso',
    recommendedPackageName: 'Pulso de Partida',
    recommendedPackageName_en: 'Starting Pulse',
    recommendedPackageName_es: 'Pulso de Inicio',
    whyThisPackage:
      'Por apenas R$ 250 pelo ciclo completo de 3 meses, você tem domínio incluso, Google Empresa semanal e 25 vídeos Shorts com Edição Avançada.',
    whyThisPackage_en:
      'For just R$ 250 for the full 3-month cycle, you get included domain, weekly Google updates, and 25 Shorts with Advanced Editing.',
    whyThisPackage_es:
      'Por solo R$ 250 por el ciclo completo de 3 meses, incluye dominio, Google semanal y 25 Shorts con Edición Avanzada.',
  },
  {
    id: 'trava-3',
    shortQuestion: 'Frieza na crise e visão estratégica no crescimento',
    shortQuestion_en: 'Composure in crisis and strategic vision in growth',
    shortQuestion_es: 'Serenidad en la crisis y visión estratégica en el crecimiento',
    tagline: 'Foco Integrado Flexível e Adaptação Dinâmica ao Terreno',
    tagline_en: 'Flexible Integrated Focus and Dynamic Field Adaptation',
    tagline_es: 'Enfoque Integrado Flexible y Adaptación Dinámica al Terreno',
    iconName: 'ShieldCheck',
    diagnosis:
      'O mercado é dinâmico: num mês o cenário pede contenção de gastos e defesa feroz de margem; no outro, abre uma brecha para você acelerar e atropelar os concorrentes. Você não pode ficar preso a um plano engessado.',
    diagnosis_en:
      'Markets change fast: one month demands strict cost control and margin defense; the next opens a window to accelerate past competitors. You cannot afford to be trapped in rigid agency plans.',
    diagnosis_es:
      'El mercado es dinámico: un mes exige controlar gastos y defender márgenes; al siguiente, se abre una oportunidad para acelerar y superar a los competidores. No puede depender de planes rígidos.',
    strategicAction:
      'Presença omnicanal agressiva e modular: YouTube, Instagram, Facebook e Google Empresa trabalhando em sincronia, com a metodologia proprietária Marketing Quântico 2.0 sintonizando cada movimento.',
    strategicAction_en:
      'Aggressive modular omnichannel presence: YouTube, Instagram, Facebook, and Google Business operating in lockstep, powered by our proprietary Quantum Marketing 2.0 framework.',
    strategicAction_es:
      'Presencia omnicanal agresiva y modular: YouTube, Instagram, Facebook y Google Empresa sincronizados, con la metodología proprietaria Marketing Cuántico 2.0 guiando cada paso.',
    recommendedPackageId: 'premium',
    recommendedPackageName: 'Cosmo Nexo Premium',
    recommendedPackageName_en: 'Cosmo Nexo Premium',
    recommendedPackageName_es: 'Cosmo Nexo Premium',
    whyThisPackage:
      'O topo da cadeia: 3 atualizações semanais no Google, 49 Shorts, 4 vídeos longos, 45 mídias produzidas e 2 domínios (.com.br + .com).',
    whyThisPackage_en:
      'The top tier: 3 weekly Google updates, 49 Shorts, 4 long-form videos, 45 produced media assets, and 2 domains (.com.br + .com).',
    whyThisPackage_es:
      'El nivel supremo: 3 actualizaciones semanales en Google, 49 Shorts, 4 videos largos, 45 piezas de medios y 2 dominios (.com.br + .com).',
  },
  {
    id: 'trava-4',
    shortQuestion: 'Eliminar reféns de softwares caros e assumir controle dos dados',
    shortQuestion_en: 'Eliminate expensive software lock-in and take control of data',
    shortQuestion_es: 'Eliminar rehenes de software costoso y tomar el control de datos',
    tagline: 'Arquitetura Composável, Soberania de Dados e Fim do Lock-in',
    tagline_en: 'Composable Architecture, Data Sovereignty, and Freedom from Lock-In',
    tagline_es: 'Arquitectura Componible, Soberanía de Datos y Fin de Contratos Rehenes',
    iconName: 'Database',
    diagnosis:
      'Pagar fortunas todo mês para suítes de marketing onde 70% das funções ficam ociosas e seus contatos ficam presos no sistema deles é um tiro no pé. Se você cancelar, perde seu histórico inteiro.',
    diagnosis_en:
      'Paying fortunes every month for marketing software suites where 70% of features sit idle and your contacts are trapped in their proprietary silo is a disaster. If you cancel, you lose your entire history.',
    diagnosis_es:
      'Pagar fortunas mensuales por suites de marketing donde el 70% de las funciones quedan inactivas y sus contactos quedan atrapados es insostenible. Si cancela, pierde todo su historial.',
    strategicAction:
      'Soberania total: domínio próprio registrado para a sua empresa, canais oficiais em seu nome e controle irrestrito da inteligência comercial sem pagar pedágio perpétuo para intermediários.',
    strategicAction_en:
      'Total sovereignty: custom domain registered directly in your name, official channels owned by you, and unrestricted control of sales intelligence without perpetual middleman tolls.',
    strategicAction_es:
      'Soberanía total: dominio propio registrado a nombre de su empresa, canales oficiales a su nombre y control sin restricciones de la inteligencia comercial sin peajes perpetuos.',
    recommendedPackageId: 'sinergia',
    recommendedPackageName: 'Sinergia 21',
    recommendedPackageName_en: 'Synergy 21',
    recommendedPackageName_es: 'Sinergia 21',
    whyThisPackage:
      'Domínio .com.br garantido na solução, presença programada profissional e independência técnica sem mensalidades abusivas de ferramentas monolíticas.',
    whyThisPackage_en:
      '.com.br domain included directly, professional scheduled presence, and technical independence without exorbitant monthly software fees.',
    whyThisPackage_es:
      'Dominio .com.br incluido en la solución, presencia programada profesional e independencia técnica sin mensalidades abusivas.',
  },
  {
    id: 'trava-5',
    shortQuestion: 'Destruir a invisibilidade de mercado e destacar a marca',
    shortQuestion_en: 'Break market invisibility and make your brand stand out',
    shortQuestion_es: 'Destruir la invisibilidad del mercado y destacar la marca',
    tagline: 'Engenharia Semiótica, Quebra de Padrão e Diferenciação Incisiva',
    tagline_en: 'Semiotic Engineering, Pattern Interruption, and Incisive Distinction',
    tagline_es: 'Ingeniería Semiótica, Ruptura de Patrones y Diferenciación Incisiva',
    iconName: 'Sparkles',
    diagnosis:
      'Se o seu perfil parece um panfleto digital genérico feito em série com foto de banco de imagens baratas (o famoso "conteúdo sintético sem alma"), as pessoas passam direto com os olhos fechados.',
    diagnosis_en:
      'If your social profile looks like a generic cookie-cutter digital flyer made with cheap stock photos (the dreaded "soulless synthetic content"), customers scroll right past without a second glance.',
    diagnosis_es:
      'Si su perfil parece un folleto digital genérico hecho en serie con fotos de banco de imágenes baratas (el típico "contenido sintético sin alma"), la gente pasa de largo sin mirar.',
    strategicAction:
      'Mídias com Edição Avançada de verdade: peças visuais elegantes, narrativa envolvente e padrão estético de liderança que faz a sua pequena ou média empresa se posicionar acima dos gigantes.',
    strategicAction_en:
      'Genuine media with Advanced Editing: elegant visuals, compelling narrative, and executive-level aesthetic standards that elevate your SMB above industry giants.',
    strategicAction_es:
      'Medios con Edición Avanzada real: piezas visuales elegantes, narrativa envolvente y estándar estético de liderazgo que posiciona a su PYME por encima de los grandes.',
    recommendedPackageId: 'premium',
    recommendedPackageName: 'Cosmo Nexo Premium',
    recommendedPackageName_en: 'Cosmo Nexo Premium',
    recommendedPackageName_es: 'Cosmo Nexo Premium',
    whyThisPackage:
      '30 imagens e 15 vídeos de alto padrão, presença massiva no YouTube, Facebook e Instagram, quebrando a invisibilidade do seu negócio.',
    whyThisPackage_en:
      '30 high-standard images and 15 videos, extensive presence on YouTube, Facebook, and Instagram, shattering your business\'s invisibility.',
    whyThisPackage_es:
      '30 imágenes y 15 videos de alto impacto, presencia masiva en YouTube, Facebook e Instagram, destruyendo la invisibilidad de su negocio.',
  },
];

export const CORE_PACKAGES: PackagePlan[] = [
  {
    id: 'pulso',
    name: 'Pulso de Partida',
    name_en: 'Starting Pulse',
    name_es: 'Pulso de Inicio',
    tagline: 'Presença digital essencial com foco em Google Empresa + YouTube.',
    tagline_en: 'Essential digital presence focused on Google Business + YouTube.',
    tagline_es: 'Presencia digital esencial con foco en Google Empresa + YouTube.',
    price: 250,
    period: 'Ciclo fechado de 3 meses',
    period_en: 'Closed 3-month cycle',
    period_es: 'Ciclo cerrado de 3 meses',
    badge: 'Entrada Estratégica',
    badge_en: 'Strategic Entry',
    badge_es: 'Entrada Estratégica',
    googleEmpresaUpdates: 1,
    googleEmpresaTotal: 12,
    youtubeShortsWeekly: 2,
    youtubeLongVideosTotal: 1,
    instagramPostsWeekly: 0,
    facebookPostsWeekly: 0,
    mediaImages: 10,
    mediaVideos: 5,
    domainIncluded: '.site no 1º ano c/ migração para .com.br',
    domainIncluded_en: '.site in 1st yr w/ migration to .com.br',
    domainIncluded_es: '.site en 1er año c/ migración a .com.br',
    methodology: 'Metodologia Tradicional Sólida',
    methodology_en: 'Solid Traditional Methodology',
    methodology_es: 'Metodología Tradicional Sólida',
    features: [
      'Configuração profissional do Google Empresa',
      '1 atualização estratégica por semana (12 no ciclo)',
      'Indexação completa nos motores de busca',
      'Canal no YouTube configurado e padronizado',
      '1 vídeo longo de apresentação institucional/portfólio',
      '1 Short no lançamento + 2 Shorts por semana (25 Shorts)',
      '10 imagens + 5 vídeos com Edição Avançada',
      'Domínio incluído na solução (.site -> .com.br)',
      'Sem fidelidade ou renovação oculta forçada',
    ],
    features_en: [
      'Professional Google Business setup & optimization',
      '1 strategic update per week (12 in cycle)',
      'Complete indexing across search engines',
      'Standardized, configured YouTube channel',
      '1 long presentation/portfolio video',
      '1 launch Short + 2 Shorts per week (25 Shorts)',
      '10 images + 5 videos with Advanced Editing',
      'Domain included in solution (.site -> .com.br)',
      'No lock-in contracts or forced hidden renewals',
    ],
    features_es: [
      'Configuración profesional de Google Empresa',
      '1 actualización estratégica por semana (12 en el ciclo)',
      'Indexación completa en motores de búsqueda',
      'Canal de YouTube configurado y estandarizado',
      '1 video largo de presentación/portafolio',
      '1 Short de lanzamiento + 2 Shorts por semana (25 Shorts)',
      '10 imágenes + 5 videos con Edición Avanzada',
      'Dominio incluido en la solución (.site -> .com.br)',
      'Sin permanencia forzada ni renovaciones ocultas',
    ],
  },
  {
    id: 'sinergia',
    name: 'Sinergia 21',
    name_en: 'Synergy 21',
    name_es: 'Sinergia 21',
    tagline: 'Presença ampliada unindo Google, YouTube e presença programada no Instagram.',
    tagline_en: 'Expanded presence combining Google, YouTube, and scheduled Instagram posts.',
    tagline_es: 'Presencia ampliada uniendo Google, YouTube y publicaciones programadas en Instagram.',
    price: 350,
    period: 'Ciclo fechado de 3 meses',
    period_en: 'Closed 3-month cycle',
    period_es: 'Ciclo cerrado de 3 meses',
    badge: 'Mais Escolhido por PMEs',
    badge_en: 'Most Popular for SMBs',
    badge_es: 'Más Elegido por PYMEs',
    highlight: true,
    googleEmpresaUpdates: 2,
    googleEmpresaTotal: 24,
    youtubeShortsWeekly: 3,
    youtubeLongVideosTotal: 1,
    instagramPostsWeekly: 2,
    facebookPostsWeekly: 0,
    mediaImages: 20,
    mediaVideos: 10,
    domainIncluded: '.com.br registrado e incluso',
    domainIncluded_en: '.com.br registered and included',
    domainIncluded_es: '.com.br registrado e incluido',
    methodology: 'Metodologia Tradicional Aprimorada',
    methodology_en: 'Enhanced Traditional Methodology',
    methodology_es: 'Metodología Tradicional Mejorada',
    features: [
      'Tudo do pacote Pulso de Partida',
      'Google Empresa c/ 2 atualizações por semana (24 no ciclo)',
      'YouTube: 3 Shorts por semana durante os 3 meses (37 Shorts)',
      'Instagram: Configuração inicial + 1 post lançamento + 2 posts/semana (25 posts)',
      '20 imagens + 10 vídeos com Edição Avançada',
      'Domínio .com.br incluso diretamente na solução',
      'Presença social programada e alinhada ao calendário comercial',
      'Acompanhamento de métricas operacionais reais',
    ],
    features_en: [
      'Everything in Pulso de Partida package',
      'Google Business w/ 2 updates per week (24 in cycle)',
      'YouTube: 3 Shorts per week over 3 months (37 Shorts)',
      'Instagram: Setup + 1 launch post + 2 posts/week (25 posts)',
      '20 images + 10 videos with Advanced Editing',
      '.com.br domain included directly in solution',
      'Scheduled social presence aligned to sales calendar',
      'Tracking of real operational metrics',
    ],
    features_es: [
      'Todo lo del paquete Pulso de Partida',
      'Google Empresa c/ 2 actualizaciones por semana (24 en el ciclo)',
      'YouTube: 3 Shorts por semana durante 3 meses (37 Shorts)',
      'Instagram: Setup inicial + 1 post lanzamiento + 2 posts/sem (25 posts)',
      '20 imágenes + 10 videos con Edición Avanzada',
      'Dominio .com.br incluido directamente en la solución',
      'Presencia social programada alineada al calendario comercial',
      'Seguimiento de métricas operativas reales',
    ],
  },
  {
    id: 'premium',
    name: 'Cosmo Nexo Premium',
    name_en: 'Cosmo Nexo Premium',
    name_es: 'Cosmo Nexo Premium',
    tagline: 'Intensidade máxima multicanal e camada estratégica Marketing Quântico 2.0.',
    tagline_en: 'Maximum multichannel intensity with Quantum Marketing 2.0 strategic layer.',
    tagline_es: 'Intensidad máxima multicanal y capa estratégica Marketing Cuántico 2.0.',
    price: 500,
    period: 'Ciclo fechado de 3 meses',
    period_en: 'Closed 3-month cycle',
    period_es: 'Ciclo cerrado de 3 meses',
    badge: 'Autoridade Suprema',
    badge_en: 'Supreme Authority',
    badge_es: 'Autoridad Suprema',
    googleEmpresaUpdates: 3,
    googleEmpresaTotal: 36,
    youtubeShortsWeekly: 4,
    youtubeLongVideosTotal: 4,
    instagramPostsWeekly: 3,
    facebookPostsWeekly: 3,
    mediaImages: 30,
    mediaVideos: 15,
    domainIncluded: '.com.br + .com inclusos',
    domainIncluded_en: '.com.br + .com included',
    domainIncluded_es: '.com.br + .com incluidos',
    methodology: 'Metodologia Proprietária Marketing Quântico 2.0',
    methodology_en: 'Proprietary Quantum Marketing 2.0 Methodology',
    methodology_es: 'Metodología Propietaria Marketing Cuántico 2.0',
    features: [
      'Tudo do pacote Sinergia 21 com frequências ampliadas',
      'Google Empresa c/ 3 atualizações por semana (36 no ciclo)',
      'YouTube: 4 Shorts por semana + 1 vídeo longo adicional por mês (49 Shorts + 4 vídeos longos)',
      'Instagram: 3 posts programados por semana (37 posts)',
      'Facebook: Configuração + 3 posts programados por semana (37 posts)',
      '30 imagens + 15 vídeos de alto impacto com Edição Avançada',
      '2 Domínios inclusos na solução (.com.br + .com)',
      'Camada de inteligência estratégica Marketing Quântico 2.0',
      'Sintonização de contexto em tempo real para seu negócio',
    ],
    features_en: [
      'Everything in Sinergia 21 package with amplified cadence',
      'Google Business w/ 3 updates per week (36 in cycle)',
      'YouTube: 4 Shorts/week + 1 extra long video/mo (49 Shorts + 4 long videos)',
      'Instagram: 3 scheduled posts per week (37 posts)',
      'Facebook: Setup + 3 scheduled posts per week (37 posts)',
      '30 high-impact images + 15 videos with Advanced Editing',
      '2 Domains included in solution (.com.br + .com)',
      'Quantum Marketing 2.0 strategic intelligence layer',
      'Real-time context tuning for your business',
    ],
    features_es: [
      'Todo lo del paquete Sinergia 21 con frecuencias ampliadas',
      'Google Empresa c/ 3 actualizaciones por semana (36 en el ciclo)',
      'YouTube: 4 Shorts/sem + 1 video largo extra/mes (49 Shorts + 4 videos largos)',
      'Instagram: 3 publicaciones programadas por semana (37 posts)',
      'Facebook: Configuración + 3 publicaciones programadas por semana (37 posts)',
      '30 imágenes de alto impacto + 15 videos con Edición Avanzada',
      '2 Dominios incluidos en la solución (.com.br + .com)',
      'Capa de inteligencia estratégica Marketing Cuántico 2.0',
      'Sintonización de contexto en tiempo real para su negocio',
    ],
  },
];

export const ADDONS: AddonPlan[] = [
  {
    id: 'impulso',
    name: 'Impulso',
    name_en: 'Impulse',
    name_es: 'Impulso',
    price: 100,
    extraDomains: '+1 domínio .com adicional',
    extraDomains_en: '+1 additional .com domain',
    extraDomains_es: '+1 dominio .com adicional',
    extraPostsWeeklyPerNetwork: 2,
    extraGoogleUpdatesWeekly: 1,
    extraImages: 5,
    extraVideos: 3,
    description:
      '+2 posts/semana por rede ativa no pacote, +1 atualização semanal no Google, +5 imagens e +3 vídeos com Edição Avançada e +1 domínio .com.',
    description_en:
      '+2 posts/wk per active social network, +1 weekly Google update, +5 images and +3 videos with Advanced Editing, and +1 .com domain.',
    description_es:
      '+2 posts/sem por red activa, +1 actualización semanal en Google, +5 imágenes y +3 videos con Edición Avanzada y +1 dominio .com.',
  },
  {
    id: 'convergencia',
    name: 'Convergência',
    name_en: 'Convergence',
    name_es: 'Convergencia',
    price: 150,
    extraDomains: '+1 domínio .com adicional',
    extraDomains_en: '+1 additional .com domain',
    extraDomains_es: '+1 dominio .com adicional',
    extraPostsWeeklyPerNetwork: 4,
    extraGoogleUpdatesWeekly: 2,
    extraImages: 10,
    extraVideos: 6,
    description:
      '+4 posts/semana por rede ativa, +2 atualizações semanais no Google, +10 imagens e +6 vídeos com Edição Avançada e +1 domínio .com.',
    description_en:
      '+4 posts/wk per active network, +2 weekly Google updates, +10 images and +6 videos with Advanced Editing, and +1 .com domain.',
    description_es:
      '+4 posts/sem por red activa, +2 actualizaciones semanales en Google, +10 imágenes y +6 videos con Edición Avanzada y +1 dominio .com.',
  },
  {
    id: 'horizonte',
    name: 'Horizonte',
    name_en: 'Horizon',
    name_es: 'Horizonte',
    price: 200,
    extraDomains: '+1 domínio .com + 1 domínio .org adicionais',
    extraDomains_en: '+1 .com + 1 .org additional domains',
    extraDomains_es: '+1 dominio .com + 1 dominio .org adicionales',
    extraPostsWeeklyPerNetwork: 6,
    extraGoogleUpdatesWeekly: 3,
    extraImages: 15,
    extraVideos: 9,
    description:
      'Maior intensidade modular: +6 posts/semana por rede, +3 atualizações semanais no Google, +15 imagens e +9 vídeos com Edição Avançada e +2 domínios (.com + .org).',
    description_en:
      'Maximum modular intensity: +6 posts/wk per network, +3 weekly Google updates, +15 images and +9 videos with Advanced Editing, and +2 domains (.com + .org).',
    description_es:
      'Mayor intensidad modular: +6 posts/sem por red, +3 actualizaciones semanales en Google, +15 imágenes y +9 videos con Edición Avanzada y +2 dominios (.com + .org).',
  },
];

export const CONTACT_INFO = {
  instagram: 'https://instagram.com/cosmonovabr',
  instagramDirect: 'https://ig.me/m/cosmonovabr',
  instagramHandle: '@cosmonovabr',
  facebook: 'https://facebook.com/cosmonovabr',
  facebookHandle: '@cosmonovabr',
  youtube: 'https://youtube.com/@cosmonovabr',
  youtubeHandle: '@cosmonovabr',
  email: 'cosmonovabr@gmail.com',
  googleProfile: 'https://share.google/a8VHGME1kglpjCqeL',
};
