import type {
  BasePackage,
  DilemmaItem,
  FaqItem,
  Lang,
  ModularAddon,
  ModuleId,
  PackageId,
  PillarCard,
  ShowcaseTabContent,
  SimulatorDeliverable,
} from './types';
import { LINKS } from './icons';

export interface SiteCopy {
  htmlLang: string;
  pageTitle: string;
  nav: {
    unlock: string;
    packages: string;
    simulator: string;
    contact: string;
    googleProfile: string;
    simulateBtn: string;
    toggleThemeLabel: string;
  };
  hero: {
    kicker: string;
    headlineStart: string;
    headlineMain: string;
    headlineHighlight: string;
    subtitle: string;
    pills: [string, string, string, string];
  };
  dilemmasSection: {
    kicker: string;
    title: string;
    helper: string;
    diagnosisTitle: string;
    actionKicker: string;
    recKicker: string;
    configureBtn: string;
    viewAllBtn: string;
    items: DilemmaItem[];
  };
  presenceSection: {
    kicker: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    pillars: PillarCard[];
    browserUrl: string;
    tabs: ShowcaseTabContent[];
  };
  packagesSection: {
    kicker: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    tabBase: string;
    tabVibePacks: string;
    includedHeading: string;
    vibePacksTitle: string;
    vibePacksSubtitle: string;
    vibePackSelectBtn: string;
    packages: BasePackage[];
    rules: [
      { label: string; title: string; desc: string },
      { label: string; title: string; desc: string },
      { label: string; title: string; desc: string }
    ];
  };
  simulatorSection: {
    kicker: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    step1Label: string;
    step1Cycle: string;
    step2Label: string;
    referralLabel: string;
    referralSub: string;
    referralBadge: string;
    summaryKicker: string;
    summaryCycleBadge: string;
    baseLineLabel: string;
    addonLineLabel: string;
    referralLineLabel: string;
    totalLabel: string;
    totalSub: string;
    quarterHeading: string;
    googleUpdatesLabel: string;
    youtubeShortsLabel: string;
    imagesLabel: string;
    videosLabel: string;
    socialPostsLabel: string;
    sendDirectBtn: string;
    sendEmailBtn: string;
    copySummaryBtn: string;
    copiedToast: string;
    addons: ModularAddon[];
    getDeliverables: (pkgId: PackageId, modId: ModuleId) => SimulatorDeliverable;
    buildProposalMessage: (params: {
      pkgName: string;
      pkgPrice: number;
      addonName: string;
      addonPrice: number;
      hasReferral: boolean;
      total: number;
      deliverables: SimulatorDeliverable;
    }) => string;
    emailSubject: (pkgName: string) => string;
  };
  referralSection: {
    kicker: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    subtitle: string;
    friendLabel: string;
    friendOffer: string;
    friendDesc: string;
    youLabel: string;
    youOffer: string;
    youDesc: string;
    ruleNote: string;
    simTitle: string;
    simBadge: string;
    simQuestion: string;
    friendSingular: string;
    friendPlural: string;
    limitLabel: string;
    gainsLabel: string;
    trimesterSingular: string;
    trimesterPlural: string;
    discountGivenLabel: string;
    shareDirectBtn: string;
    copyInviteBtn: string;
    copiedInviteToast: string;
    buildInviteMessage: (count: number) => string;
  };
  contactSection: {
    kicker: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    googleBadge: string;
    googleRating: string;
    googleTitle: string;
    googleDesc: string;
    googleCta: string;
    cards: [
      { title: string; handle: string; desc: string; href: string; external: boolean },
      { title: string; handle: string; desc: string; href: string; external: boolean },
      { title: string; handle: string; desc: string; href: string; external: boolean },
      { title: string; handle: string; desc: string; href: string; external: boolean }
    ];
    strategist: {
      name: string;
      role: string;
      bio: string;
      whatsappLabel: string;
    };
    faq: {
      kicker: string;
      title: string;
      items: FaqItem[];
    };
  };
  footer: {
    brandDesc: string;
    navTitle: string;
    navLinks: Array<{ label: string; href: string; external?: boolean }>;
    locTitle: string;
    locSub: string;
    locDesc: string;
    locBtn: string;
    copyright: string;
    taglineStart: string;
    taglineHighlight: string;
  };
}

function formatBRL(val: number): string {
  return `R$ ${val.toFixed(2).replace('.', ',')}`;
}

export const TRANSLATIONS: Record<Lang, SiteCopy> = {
  pt: {
    htmlLang: 'pt-BR',
    pageTitle: 'Cosmo Nova Tech — Presença Digital Inteligente & Tração Comercial',
    nav: {
      unlock: 'Destravar Negócio',
      packages: 'Pacotes Principais',
      simulator: 'Simulador',
      contact: 'Falar Conosco',
      googleProfile: 'Perfil no Google ↗',
      simulateBtn: 'SIMULAR MEU PLANO',
      toggleThemeLabel: 'Alternar tema claro/escuro',
    },
    hero: {
      kicker: 'PRESENÇA DIGITAL INTELIGENTE & TRAÇÃO COMERCIAL PARA PMES',
      headlineStart: 'Chega de papo furado.',
      headlineMain: 'SUA EMPRESA',
      headlineHighlight: 'NO TOPO COM SOBERANIA.',
      subtitle:
        'Sem mensalidades eternas de ferramentas que você mal usa. Entregamos estrutura modular fechada no Marketing Quântico 2.0 de 3 meses: Google Empresas e LLMs dominante, mídia com Edição Avançada e domínio próprio incluso, além de outros inúmeros benefícios que você usa de verdade.',
      pills: [
        'Ciclo fechado de 3 meses',
        'Domínio registrado incluso',
        'Mídias com Edição Avançada',
        'Zero dependência de terceiros',
      ],
    },
    dilemmasSection: {
      kicker: 'SINTONIZAÇÃO IMEDIATA DE CONTEXTO',
      title: 'Qual é a principal trava do seu negócio hoje?',
      helper: 'Clique no seu maior desafio agora. A gente te dá o diagnóstico preto no branco e o remédio exato.',
      diagnosisTitle: 'Diagnóstico Preto no Branco',
      actionKicker: 'O QUE FAREMOS NA PRÁTICA:',
      recKicker: 'RECOMENDAÇÃO COSMO NOVA',
      configureBtn: 'Configurar Esse Pacote →',
      viewAllBtn: 'Ver Todos os Pacotes',
      items: [
        {
          id: 'alinhamento',
          icon: 'compass',
          label: 'Alinhar equipe e propósito inegociável',
          diagnosis:
            '"Quando a comunicação externa da empresa é confusa, o time interno também perde o norte. Posicionamento sólido começa por uma vitrine digital padronizada que todo colaborador tem orgulho de mostrar."',
          action:
            'Padronização visual completa do Google Empresa e LLMs, YouTube institucional com vídeo manifesto e inclusão em motores de portfólio.',
          recommendedPkgId: 'sinergia',
          recommendedPkgName: 'Sinergia 21',
          recommendedDesc:
            'Por R$ 500 no ciclo de 3 meses, você garante uma visibilidade Pro no Google, LLMs e motores de portfólio.',
          tierDots: 2,
        },
        {
          id: 'custos',
          icon: 'trending',
          label: 'Cortar custos, destravar gargalos e faturar rápido',
          diagnosis:
            '"Chega de queimar dinheiro com promessas mirabolantes e posts fofos que não trazem ninguém pro caixa. O que você precisa é ser encontrado na hora exata por quem já está com a carteira na mão procurando o seu serviço."',
          action:
            'Foco cirúrgico em quem já quer comprar ou adquirir um serviço: Google Empresa otimizado no topo da sua região, indexação técnica impecável no modelo Quântico e vídeos rápidos no YouTube mostrando sua solução em ação.',
          recommendedPkgId: 'pulso',
          recommendedPkgName: 'Pulso de Partida',
          recommendedDesc:
            'Por apenas R$ 300 pelo ciclo completo de 3 meses, você tem domínio de base mais elevado e entrega Flash no Google e LLMs.',
          tierDots: 1,
        },
        {
          id: 'crise',
          icon: 'shield',
          label: 'Frieza na crise e visão estratégica no crescimento',
          diagnosis:
            '"Na turbulência, quem corta visibilidade desaparece da mente do mercado. Mas crescer sem previsibilidade de caixa é suicídio. Você precisa de tração contínua com custo fixo e previsível."',
          action:
            'Estrutura trimestral blindada contra surpresas: presença multicanal contínua no Google, YouTube, LLMs e plataformas de portfólio com acompanhamento de métricas operacionais reais no modelo Pro.',
          recommendedPkgId: 'sinergia',
          recommendedPkgName: 'Sinergia 21',
          recommendedDesc:
            'Sinergia 21 entrega 3 meses de ritmo comercial previsível por R$ 500 únicos: Vitrine e gerenciamento Pro.',
          tierDots: 2,
        },
        {
          id: 'soberania',
          icon: 'lock',
          label: 'Eliminar reféns de softwares caros e assumir controle dos dados',
          diagnosis:
            '"Agências tradicionais prendem seu site, domínio e contas em contratos reféns. Quando você cancela, perde tudo. Soberania digital é ter a chave do seu próprio patrimônio no seu nome."',
          action:
            'Registro de domínio próprio diretamente em sua titularidade, canais configurados no seu e-mail corporativo e entrega modular fechada sem amarração de mensalidade.',
          recommendedPkgId: 'pulso',
          recommendedPkgName: 'Pulso de Partida',
          recommendedDesc:
            'Comece com autonomia total no Pulso de Partida (R$ 300): domínio próprio incluso no seu nome, zero fidelidade e estrutura 100% sua após os 3 meses.',
          tierDots: 1,
        },
        {
          id: 'invisibilidade',
          icon: 'megaphone',
          label: 'Destruir a invisibilidade de mercado e destacar a marca',
          diagnosis:
            '"Ser o melhor da sua cidade não paga boleto se ninguém sabe que você existe. Quando um concorrente inferior aparece primeiro com visual profissional, ele leva o cliente que era seu."',
          action:
            'Ofensiva multicanal de autoridade suprema: Google Empresa e GEO em LLMs no modelo Espacial e Criação de Mídia Avançada com metodologia quântica no modelo Espacial.',
          recommendedPkgId: 'nexo',
          recommendedPkgName: 'Cosmo Nexo Premium',
          recommendedDesc:
            'Cosmo Nexo Premium (R$ 750/ciclo) você ganha mídia avançada espacial no modelo quântico, domínios extras e vínculo em multi motores de busca.',
          tierDots: 3,
        },
      ],
    },
    presenceSection: {
      kicker: 'ENGENHARIA DE PRESENÇA SEM ENROLAÇÃO',
      titleStart: 'Como Colocamos a Sua Empresa',
      titleHighlight: 'NO MAPA DA SUA REGIÃO',
      subtitle:
        'Esqueça as teorias mirabolantes de agências convencionais. Nós focamos nas pontas operacionais que trazem faturamento real e constroem autoridade contínua.',
      pillars: [
        {
          icon: 'mapPin',
          title: 'Google Empresa Ativo',
          description:
            'Atualizações semanais consistentes no seu perfil do Google. Quem pesquisa pelo seu serviço na sua região te encontra primeiro, com fotos, novidades e reputação impecável.',
        },
        {
          icon: 'youtube',
          title: 'Plataformas de Portfólio como Pilar',
          description:
            'O YouTube é o segundo maior buscador do planeta. Criamos seu vídeo institucional de apresentação e alimentamos o canal com Shorts dinâmicos que ranqueiam no Google, além de outras plataformas de portfólio que fazem com que você tenha maior credibilidade no mercado.',
        },
        {
          icon: 'atom',
          title: 'Marketing Quântico 2.0',
          description:
            'Um modelo de adaptação e efetividade para o mercado atual. Deixe de insistir em abordagens invasivas e passe a alinhar suas ações à realidade de cada momento.',
        },
        {
          icon: 'shieldCheck',
          title: 'Soberania dos Dados',
          description:
            'Domínio registrado em seu nome e canais no seu e-mail. Você não fica amarrado a contratos reféns. Sua empresa é dona da própria infraestrutura.',
        },
      ],
      browserUrl: 'painel_presenca_integrada.cosmonova.tech',
      tabs: [
        {
          id: 'quantum',
          tabLabel: 'Marketing Quântico 2.0',
          kicker: 'Metodologia Proprietária Cosmo Nova',
          kickerColor: 'amber',
          title: 'MARKETING QUÂNTICO 2.0',
          metaText: 'Adaptação Contínua • Alta Precisão',
          showStars: true,
          description:
            'A estabilidade de um negócio não vem de ficar parado. O equilíbrio real é mantido pela capacidade de avançar constantemente enquanto se faz a leitura do terreno e pequenas correções de rota em tempo real.',
          ctaLabel: 'Simular Meu Plano →',
          ctaHref: '#simulador',
          ctaExternal: false,
          ctaScrollTo: '#simulador',
          subUrl: 'marketing_quantico_2.0.cosmonova.tech',
          cards: [
            {
              title: 'Visão Dinâmica',
              text: 'Compreensão de que resultados dependem da constante mudança de variáveis no cenário atual.',
            },
            {
              title: 'Metodologia Quântica',
              text: 'Interações estratégicas testadas e moldadas a partir do comportamento real.',
            },
            {
              title: 'Zero-Party Data',
              text: 'Dados fornecidos voluntariamente e sinais puros de intenção e alinhamento com o momento do cliente, alta precisão e adaptação contínua.',
            },
          ],
        },
        {
          id: 'google',
          tabLabel: 'Perfil no Google',
          kicker: 'Perfil Verificado no Google Empresa',
          kickerColor: 'emerald',
          title: 'SUA EMPRESA NO GOOGLE MAPS E BUSCA',
          metaText: '5.0 (Avaliações reais de clientes)',
          showStars: true,
          description:
            'Endereço cadastrado, horário de atendimento atualizado, catálogo de serviços e publicações semanais com novidades e fotos de alta resolução.',
          ctaLabel: 'Acessar Perfil Real ↗',
          ctaHref: LINKS.googleBusiness,
          ctaExternal: true,
          subUrl: 'share.google/7Kw6Mm1pF5C2UjzH3',
          cards: [
            {
              title: 'Rotas & Ligações',
              text: 'Botão direto para o cliente ligar ou traçar rota pelo Waze e Google Maps em um clique.',
            },
            {
              title: 'Atualizações Semanais',
              text: 'Postagens regulares mostrando produtos, bastidores e ofertas da sua PME.',
            },
            {
              title: 'Indexação Imediata',
              text: 'Sua empresa aparece tanto no computador quanto no celular de quem pesquisa por perto.',
            },
          ],
        },
        {
          id: 'youtube',
          tabLabel: 'Canal YouTube',
          kicker: 'Canal Estruturado & Indexado no YouTube',
          kickerColor: 'red',
          title: 'SEU CANAL COM SHORTS E VÍDEO INSTITUCIONAL',
          metaText: 'SEO em Vídeo • Alta Retenção Visual',
          showStars: true,
          description:
            'Hoje em dia, quando alguém faz uma busca no Google ou em uma inteligência artificial, vídeos do YouTube são mostrados como garantia de credibilidade. Ter seu portfólio e vitrine usando a metodologia quântica não é mais um luxo, mas sim uma necessidade.',
          ctaLabel: 'Ver Canal Oficial ↗',
          ctaHref: LINKS.youtube,
          ctaExternal: true,
          subUrl: 'youtube.com/@cosmonovabr',
          cards: [
            {
              title: 'Vídeo Institucional',
              text: 'Apresentação completa dos seus diferenciais, estrutura e oferta principal para converter visitantes.',
            },
            {
              title: 'Shorts Estratégico',
              text: 'Com o estouro e enxurrada de vídeos curtos na internet, muitos buscam ter visibilidade através dos Shorts.',
            },
            {
              title: 'Ranqueamento Duplo',
              text: 'Vídeos indexados tanto no YouTube quanto na primeira página do buscador Google.',
            },
          ],
        },
        {
          id: 'vitrine',
          tabLabel: 'Vitrine Digital',
          kicker: 'Feed Padronizado & Calendário Programado',
          kickerColor: 'rose',
          title: 'VITRINE COMERCIAL ATIVA EM PLATAFORMAS ESPECIALIZADAS',
          metaText: 'Edição Avançada • Identidade Consistente',
          showStars: true,
          description:
            'Configuração visual de perfil, destaques comerciais e publicações programadas durante os 3 meses sem você precisar parar a operação todo dia para postar.',
          ctaLabel: 'Ver Perfil Oficial ↗',
          ctaHref: LINKS.instagram,
          ctaExternal: true,
          subUrl: 'instagram.com/cosmonovabr',
          cards: [
            {
              title: 'Identidade de Marca Grande',
              text: 'Design consistente, tipografia profissional e zero artes genéricas de celular.',
            },
            {
              title: 'Calendário Trimestral',
              text: 'Publicações alinhadas às datas comerciais e ofertas prioritárias da sua empresa.',
            },
            {
              title: 'Conversão para Direct',
              text: 'Chamadas claras conduzindo o interessado diretamente para seu WhatsApp ou perfil.',
            },
          ],
        },
      ],
    },
    packagesSection: {
      kicker: 'ARQUITETURA MODULAR FECHADA',
      titleStart: 'Pacotes Claros.',
      titleHighlight: 'PREÇO JUSTO. CICLO DE 3 MESES.',
      subtitle:
        'Aqui não tem letrinha miúda nem surpresinha na fatura. Você contrata a solução para um ciclo fechado de 3 meses com implantação, entrega de mídias com Edição Avançada e domínio incluso.',
      tabBase: '3 Pacotes Principais (Base)',
      tabVibePacks: 'Packs Vibe',
      includedHeading: 'O QUE ESTÁ INCLUSO:',
      vibePacksTitle: 'Expansões Modulares & Packs Vibe',
      vibePacksSubtitle:
        'Adicione potência extra de mídia, atualizações no Google Empresa e domínios adicionais ao seu ciclo trimestral.',
      vibePackSelectBtn: 'ADICIONAR NO SIMULADOR →',
      packages: [
        {
          id: 'pulso',
          tierLabel: 'ENTRADA ESTRATÉGICA',
          name: 'PULSO DE PARTIDA',
          shortDesc: 'Presença digital essencial com foco em SEO e GEO Flash.',
          subtitle: 'Presença digital essencial com foco em SEO e GEO Flash.',
          price: 300,
          priceFormatted: 'R$ 300',
          cycleText: '/ Ciclo fechado de 3 meses',
          noTrapText: '✓ Sem assinatura forçada nem pegadinha',
          featured: false,
          features: [
            'Geo para LLMs: Aprimoramento de conteúdo para inteligência artificial.',
            'Configuração profissional do Google Empresa utilizando a metodologia quântica para determinar o melhor SEO/GEO.',
            'Website completo versão Flash',
            'YouTube estratégico',
            'Pinterest Estratégico',
            'Manutenção Flash',
            'Analytics Flash',
            'Mídia digital de publicidade e marketing Flash',
            'Domínio básico',
            'Sem fidelidade ou renovação oculta forçada',
          ],
          ctaLabel: 'SIMULAR E CONTRATAR →',
        },
        {
          id: 'sinergia',
          tierLabel: 'MAIS ESCOLHIDO POR PMES',
          name: 'SINERGIA 21',
          shortDesc: 'Presença ampliada unindo Portfólio Pro.',
          subtitle: 'Presença ampliada unindo Portfólio Pro.',
          price: 500,
          priceFormatted: 'R$ 500',
          cycleText: '/ Ciclo fechado de 3 meses',
          noTrapText: '✓ Sem assinatura forçada nem pegadinha',
          featured: true,
          features: [
            'Geo para LLMs: Aprimoramento de conteúdo para inteligência artificial.',
            'Configuração profissional do Google Empresa utilizando a metodologia quântica para determinar o melhor SEO/GEO.',
            'Website completo versão Pro',
            'YouTube estratégico',
            'Pinterest Estratégico',
            'Manutenção Pro',
            'Analytics Pro',
            'Mídia digital de publicidade e marketing Pro.',
            'Twitter (X) Estratégico',
            'Portfólio LinkedIn',
            'Domínio de base',
            'Sem fidelidade ou renovação oculta forçada',
          ],
          ctaLabel: 'SIMULAR E CONTRATAR →',
        },
        {
          id: 'nexo',
          tierLabel: 'AUTORIDADE SUPREMA',
          name: 'COSMO NEXO PREMIUM',
          shortDesc: 'Intensidade máxima multicanal e camada estratégica Marketing Quântico 2.0.',
          subtitle: 'Intensidade máxima multicanal e camada estratégica Marketing Quântico 2.0.',
          price: 750,
          priceFormatted: 'R$ 750',
          cycleText: '/ Ciclo fechado de 3 meses',
          noTrapText: '✓ Sem assinatura forçada nem pegadinha',
          featured: false,
          features: [
            'Geo para LLMs: Aprimoramento de conteúdo para inteligência artificial.',
            'Configuração profissional do Google Empresa utilizando a metodologia quântica para determinar o melhor SEO/GEO.',
            'Website completo versão Espacial',
            'YouTube estratégico',
            'Pinterest Estratégico',
            'Manutenção Espacial',
            'Analytics Espacial',
            'Mídia digital de publicidade e marketing Espacial',
            'Twitter (X) Estratégico',
            'Portfólio LinkedIn',
            'Domínio Múltiplo',
            'Vitrine Meta (Instagram e Facebook)',
            'Multi Motores (Google não é o único motor)',
            'Sem fidelidade ou renovação oculta forçada',
          ],
          ctaLabel: 'SIMULAR E CONTRATAR →',
        },
      ],
      rules: [
        {
          label: 'REGRA Nº 1',
          title: 'Ciclo Padrão de 3 Meses',
          desc: 'Tempo perfeito para o Google indexar o perfil, o YouTube engatar no algoritmo e sua empresa ver os primeiros resultados consistentes sem pressa descuidada.',
        },
        {
          label: 'REGRA Nº 2',
          title: 'Atualização Trimestral Opcional',
          desc: 'Ao final dos 3 meses, você escolhe se renova a rodada de atualizações. Se preferir pausar, seu site, vídeos e perfil continuam no ar sem custo surpresa.',
        },
        {
          label: 'REGRA Nº 3',
          title: 'Marketing Quântico 2.0',
          desc: 'Capacidade de alternar entre proteger o caixa no curto prazo e construir valor futuro, sempre ativada por indicadores reais do mercado.',
        },
      ],
    },
    simulatorSection: {
      kicker: 'TRANSPARÊNCIA ABSOLUTA',
      titleStart: 'Monte o Seu Pacote.',
      titleHighlight: 'VEJA NO CENTAVO QUANTO CUSTA.',
      subtitle:
        'Nada de propostas misteriosas enviadas por PDF dias depois. Escolha sua base, adicione módulos se quiser e veja na hora o cronograma de entregas dos 3 meses.',
      step1Label: '1 ESCOLHA O PACOTE PRINCIPAL (BASE)',
      step1Cycle: 'Ciclo de 3 meses',
      step2Label: '2 DESEJA ADICIONAR EXPANSÃO MODULAR? (OPCIONAL)',
      referralLabel: 'Benefício de Indicação / Primeira Contratação',
      referralSub: 'Foi indicado por um cliente ou é sua primeira contratação na Cosmo Nova?',
      referralBadge: '- R$ 25,00',
      summaryKicker: 'RESUMO DA PROPOSTA',
      summaryCycleBadge: '3 Meses',
      baseLineLabel: 'Pacote Base',
      addonLineLabel: 'Módulo Expansão',
      referralLineLabel: 'Benefício Indicação / 1ª Compra:',
      totalLabel: 'Total do Ciclo:',
      totalSub: 'Investimento único para 3 meses',
      quarterHeading: 'O QUE VOCÊ RECEBE NO TRIMESTRE:',
      googleUpdatesLabel: 'Atualizações Google',
      youtubeShortsLabel: 'Shorts no YouTube',
      imagesLabel: 'Imagens Edição Avançada',
      videosLabel: 'Vídeos Edição Avançada',
      socialPostsLabel: 'Posts Instagram/Facebook',
      sendDirectBtn: 'ENVIAR PROPOSTA PARA O DIRECT',
      sendEmailBtn: 'Enviar por E-mail',
      copySummaryBtn: 'Copiar Resumo',
      copiedToast: 'Resumo copiado!',
      addons: [
        {
          id: 'none',
          name: 'Sem Módulo',
          description: 'Apenas o pacote base',
          price: 0,
          priceLabel: '+ R$ 0',
          vibeBadge: 'Base Padrão',
          extraItems: ['Estrutura base completa do pacote selecionado', 'Domínio principal e hospedagem inclusos'],
        },
        {
          id: 'impulso',
          name: 'Impulso',
          description: 'Mídia Flash Adicional | +1 domínio extra',
          price: 150,
          priceLabel: '+ R$ 150',
          vibeBadge: 'VibePack Flash',
          extraItems: ['+1 atualização extra no Google Empresa', 'Upgrade/adição de Mídia Flash', '+1 domínio adicional incluso'],
        },
        {
          id: 'convergencia',
          name: 'Convergência',
          description: 'Mídia Pro Adicional | +1 domínio extra',
          price: 200,
          priceLabel: '+ R$ 200',
          vibeBadge: 'VibePack Pro',
          extraItems: ['+2 atualizações extras no Google Empresa', 'Upgrade/adição de Mídia Pro', '+1 domínio adicional incluso'],
        },
        {
          id: 'horizonte',
          name: 'Horizonte',
          description: 'Mídia Espacial Adicional | +2 domínios extras',
          price: 250,
          priceLabel: '+ R$ 250',
          vibeBadge: 'VibePack Espacial',
          extraItems: ['+3 a +5 atualizações extras no Google Empresa', 'Upgrade/adição de Mídia Espacial', '+2 domínios adicionais inclusos'],
        },
      ],
      getDeliverables: (pkgId, modId) => {
        if (pkgId === 'pulso') {
          const map: Record<ModuleId, SimulatorDeliverable> = {
            none: {
              googleUpdates: '6x',
              youtubeShorts: 'Mídia Flash',
              images: 'Mídia Flash',
              videos: 'Vídeos',
              domainNote: 'Domínio e hospedagem inclusos',
            },
            impulso: {
              googleUpdates: '7x',
              youtubeShorts: 'Mídia Pro',
              images: 'Mídia Pro',
              videos: 'Vídeos',
              domainNote: 'Domínio e hospedagem inclusos + 1 domínio adicional',
            },
            convergencia: {
              googleUpdates: '8x',
              youtubeShorts: 'Mídia Pro',
              images: 'Mídia Pro',
              videos: 'Vídeos',
              domainNote: 'Domínio e hospedagem inclusos + 1 domínio adicional',
            },
            horizonte: {
              googleUpdates: '9x',
              youtubeShorts: 'Mídia Espacial',
              images: 'Mídia Espacial',
              videos: 'Vídeos',
              domainNote: 'Domínio e hospedagem inclusos + 2 domínios adicionais',
            },
          };
          return map[modId];
        }
        if (pkgId === 'sinergia') {
          const map: Record<ModuleId, SimulatorDeliverable> = {
            none: {
              googleUpdates: '12x',
              youtubeShorts: 'Mídia Pro',
              images: 'Mídia Pro',
              videos: 'Vídeos',
              socialPosts: '25 posts',
              domainNote: 'Domínio e hospedagem inclusos',
            },
            impulso: {
              googleUpdates: '13x',
              youtubeShorts: 'Mídia Pro',
              images: 'Mídia Pro',
              videos: 'Vídeos',
              socialPosts: '25 posts',
              domainNote: 'Domínio e hospedagem inclusos + 1 domínio adicional',
            },
            convergencia: {
              googleUpdates: '14x',
              youtubeShorts: 'Mídia Pro',
              images: 'Mídia Pro',
              videos: 'Vídeos',
              socialPosts: '25 posts',
              domainNote: 'Domínio e hospedagem inclusos + 1 domínio adicional',
            },
            horizonte: {
              googleUpdates: '15x',
              youtubeShorts: 'Mídia Espacial',
              images: 'Mídia Espacial',
              videos: 'Vídeos',
              socialPosts: '25 posts',
              domainNote: 'Domínio e hospedagem inclusos + 2 domínios adicionais',
            },
          };
          return map[modId];
        }
        const nexoMap: Record<ModuleId, SimulatorDeliverable> = {
          none: {
            googleUpdates: '15x',
            youtubeShorts: 'Mídia Espacial',
            images: 'Mídia Espacial',
            videos: 'Vídeos',
            socialPosts: '74 posts',
            domainNote: 'Domínio e hospedagem inclusos',
          },
          impulso: {
            googleUpdates: '16x',
            youtubeShorts: 'Mídia Espacial e +1 Mídia Flash',
            images: 'Mídia Espacial e +1 Mídia Flash',
            videos: 'Vídeos',
            socialPosts: '74 posts',
            domainNote: 'Domínio e hospedagem inclusos + 1 domínio adicional',
          },
          convergencia: {
            googleUpdates: '17x',
            youtubeShorts: 'Mídia Espacial e +1 Mídia Pro',
            images: 'Mídia Espacial e +1 Mídia Pro',
            videos: 'Vídeos',
            socialPosts: '74 posts',
            domainNote: 'Domínio e hospedagem inclusos + 1 domínio adicional',
          },
          horizonte: {
            googleUpdates: '20x',
            youtubeShorts: 'Mídia Espacial + 2 Mídias Espaciais',
            images: 'Mídia Espacial + 2 Mídias Espaciais',
            videos: 'Vídeos',
            socialPosts: '74 posts',
            domainNote: 'Domínio e hospedagem inclusos + 2 domínios adicionais',
          },
        };
        return nexoMap[modId];
      },
      buildProposalMessage: ({ pkgName, pkgPrice, addonName, addonPrice, hasReferral, total, deliverables }) => {
        const lines = [
          `Olá Cosmo Nova Tech! Montei minha proposta no Simulador (Ciclo de 3 Meses):`,
          `• Pacote Base: ${pkgName} (${formatBRL(pkgPrice)})`,
        ];
        if (addonPrice > 0) {
          lines.push(`• Módulo Expansão: ${addonName} (+ ${formatBRL(addonPrice)})`);
        }
        if (hasReferral) {
          lines.push(`• Benefício Indicação / 1ª Compra: - R$ 25,00`);
        }
        lines.push(`• Total do Ciclo (3 meses): ${formatBRL(total)}`);
        lines.push(`Entregas: ${deliverables.googleUpdates} Google, Shorts: ${deliverables.youtubeShorts}, Imagens: ${deliverables.images}${deliverables.socialPosts ? `, Instagram/Facebook: ${deliverables.socialPosts}` : ''}.`);
        lines.push(`• ${deliverables.domainNote}`);
        return lines.join('\n');
      },
      emailSubject: (pkgName) => `Proposta Cosmo Nova Tech — ${pkgName} (Ciclo 3 Meses)`,
    },
    referralSection: {
      kicker: 'PROGRAMA DE INDICAÇÃO DIRETA',
      titleStart: 'Ajude um parceiro a crescer e',
      titleHighlight: 'GANHE RODADAS GRATUITAS',
      titleEnd: 'para o seu negócio.',
      subtitle:
        'Aqui a gente valoriza quem joga junto. Se você conhece outro empresário que está invisível na internet ou gastando rios de dinheiro à toa com agência, convide ele pra Cosmo Nova Tech!',
      friendLabel: 'PARA O AMIGO INDICADO:',
      friendOffer: 'R$ 25 OFF',
      friendDesc: 'Desconto imediato e garantido na primeira contratação do ciclo trimestral dele.',
      youLabel: 'PARA VOCÊ QUE INDICOU:',
      youOffer: 'RECURSOS PRO',
      youDesc: 'A cada novo cliente pagante que você indica, você ganha um VibePack no Modelo Pro.',
      ruleNote:
        'Regra transparente: o benefício é liberado assim que o cliente indicado contrata e efetua o pagamento. Sem pegadinhas nem esquema de afiliados complicados.',
      simTitle: 'SIMULADOR DE RECOMPENSAS',
      simBadge: 'PMEs Parceiras',
      simQuestion: 'Quantos amigos empresários você vai indicar?',
      friendSingular: 'amigo',
      friendPlural: 'amigos',
      limitLabel: '(limite anual)',
      gainsLabel: 'Ganhos Táticos de Mídia Pro:',
      trimesterSingular: 'trimestre',
      trimesterPlural: 'trimestres',
      discountGivenLabel: 'Desconto total dado aos amigos:',
      shareDirectBtn: 'COMPARTILHAR CONVITE NO DIRECT',
      copyInviteBtn: 'Copiar Texto de Indicação',
      copiedInviteToast: 'Convite copiado!',
      buildInviteMessage: (count) =>
        `Fala parceiro! Recomendo a Cosmo Nova Tech para colocar sua empresa no topo do Google e das buscas em ciclo fechado de 3 meses sem mensalidade refém. Com minha indicação você ganha R$ 25 OFF na primeira contratação! (${count} ${count === 1 ? 'indicação planejada' : 'indicações planejadas'}). Confira: ${LINKS.googleBusiness}`,
    },
    contactSection: {
      kicker: 'CANAL ABERTO & DIRETO',
      titleStart: 'Bora Conversar?',
      titleHighlight: 'FALA DIRETO COM A GENTE!',
      subtitle:
        'Nada de formulários engessados que demoram 3 dias úteis para responder. Escolha a sua rede favorita, acesse nosso perfil oficial no Google ou mande uma mensagem direta no Direct.',
      googleBadge: 'VERIFICADO OFICIAL GOOGLE',
      googleRating: '★ 5.0 no Google',
      googleTitle: 'Perfil Oficial da Cosmo Nova Tech no Google',
      googleDesc: 'Veja nossa localização, fotos atualizadas, rotas e avaliações diretamente no ecossistema Google.',
      googleCta: 'ACESSAR PERFIL NO GOOGLE ↗',
      cards: [
        {
          title: 'Instagram',
          handle: '@cosmonovabr',
          desc: 'Acompanhe as novidades e bastidores.',
          href: LINKS.instagram,
          external: true,
        },
        {
          title: 'Facebook',
          handle: '@cosmonovabr',
          desc: 'Página oficial da Cosmo Nova Tech.',
          href: LINKS.facebook,
          external: true,
        },
        {
          title: 'YouTube',
          handle: '@cosmonovabr',
          desc: 'Vídeos, análises e Shorts dinâmicos.',
          href: LINKS.youtube,
          external: true,
        },
        {
          title: 'E-mail Comercial',
          handle: LINKS.email,
          desc: 'Enviar mensagem direta →',
          href: `mailto:${LINKS.email}`,
          external: false,
        },
      ],
      strategist: {
        name: 'ERICK LYSANDER',
        role: 'Especialista em Soluções Digitais Híbridas',
        bio: 'Estrategista focado em destravar os gargalos comerciais e estruturar a presença digital modular do seu negócio.',
        whatsappLabel: `WhatsApp Comercial: ${LINKS.phoneDisplay}`,
      },
      faq: {
        kicker: 'FAQ',
        title: 'Perguntas Frequentes (FAQ)',
        items: [
          {
            question: 'Do que é a empresa Cosmo Nova Tech?',
            paragraphs: [
              'Uma empresa de marketing digital e martech, proprietária da metodologia Marketing Quântico 2.0.',
            ],
          },
          {
            question: 'Onde fica a Cosmo Nova Tech?',
            paragraphs: ['A empresa tem sede no Paraná mas atua globalmente.'],
          },
          {
            question: 'O que é Marketing Quântico 2.0?',
            paragraphs: [
              'O Marketing Quântico 2.0 é uma metodologia avançada de inteligência de mercado desenvolvida para interpretar a mudança constante nas necessidades do consumidor (a superposição situacional). Ao invés de tratar o público por meio de arquétipos fixos ou funis de vendas estáticos e previsíveis, o método avalia o cenário dinâmico para garantir extrema relevância na comunicação, mitigando o ruído algorítmico e otimizando o fluxo de caixa comercial.',
              'Basicamente, é uma forma mais inteligente de entender o cliente. Em vez de tratar as pessoas como um perfil fixo e previsível (baseado apenas em idade ou cargo), a gente entende que o consumidor muda de necessidade dependendo da situação. É parar de "atirar para todos os lados" e começar a agir de acordo com a realidade exata de quem está comprando no momento, reduzindo o desperdício de tempo e dinheiro.',
            ],
          },
          {
            question: 'Marketing Quântico 2.0 é diferente do marketing digital?',
            paragraphs: [
              'Sim, bastante. O marketing digital comum costuma perseguir o cliente com o mesmo anúncio repetidas vezes (o chamado "Paradoxo do Sapato", onde você vê anúncios de algo que já comprou), confiando em dados antigos. A nossa abordagem foca em se adaptar ao cenário real, entendendo que grande parte das decisões hoje acontece em canais que as ferramentas comuns não conseguem rastrear, como grupos de WhatsApp e fóruns.',
            ],
          },
          {
            question: 'Qual a diferença entre o Marketing Quântico e o Marketing Quântico 2.0?',
            paragraphs: [
              'A principal diferença está na capacidade de entender que o cenário muda. O modelo 1.0 (Obra de Raja Rajamannar) ainda era reativo e mecânico, tentando reagir a algo que acabou de acontecer de forma rígida. A versão 2.0 entende que o cliente tem necessidades diferentes dependendo de fatores como o momento do dia, o nível de urgência ou a sua rotina, e adapta a mensagem calculando essas possibilidades para não ser inconveniente.',
            ],
          },
          {
            question: 'Quem inventou o Marketing Quântico 2.0?',
            paragraphs: [
              'O Marketing Quântico 2.0 foi integralmente inventado e estruturado por Erick Lysander, especialista em Soluções Digitais Híbridas e fundador da Cosmo Nova Tech. Esta metodologia reflete sua visão tática sobre a adaptação de empresas à entropia do mercado.',
              'O conceito de Marketing Quântico 2.0 não deve ser confundido com o conceito de “Quantum Marketing” apresentado por Raja Rajamannar em seu livro sobre a evolução dos paradigmas do marketing. São conceitos distintos, embora compartilhem o termo “quântico” e abordem transformações na forma de fazer marketing.',
            ],
            summaryTitle: 'Em resumo:',
            summaryPoints: [
              'Marketing Quântico 2.0: metodologia desenvolvida por Erick Lysander.',
              'Quantum Marketing: conceito apresentado por Raja Rajamannar, associado ao chamado “Quinto Paradigma” do marketing.',
              'São a mesma coisa? Não. O Marketing Quântico 2.0 é uma metodologia específica que utiliza sua própria definição e abordagem.',
            ],
          },
          {
            question: 'A Cosmo Nova Tech faz social mídia?',
            paragraphs: [
              'Não. A Cosmo Nova Tech desenvolve o conteúdo para redes sociais como social mídia somente criando como portfólio e vitrine no momento da implementação, mas não faz rotinamente de forma atemporal.',
            ],
          },
          {
            question: 'A Cosmo Nova Tech faz tráfego pago?',
            paragraphs: [
              'Sim. A Cosmo Nova Tech faz tráfego pago ao adquirir um pacote de extensão PackVibe.',
            ],
          },
        ],
      },
    },
    footer: {
      brandDesc:
        'Atuamos globalmente, mas com foco no Sul (PR, SC, RS) do Brasil. Agência de Marketing Digital Paranaense. Engenharia de Marketing Digital e Martech',
      navTitle: 'NAVEGAÇÃO DIRETA',
      navLinks: [
        { label: 'Destravar Negócio (5 Dilemas)', href: '#destravar' },
        { label: 'Pacotes Principais (3 Meses)', href: '#pacotes' },
        { label: 'Calculadora & Simulador Interativo', href: '#simulador' },
        { label: 'Google Empresa & Canais', href: '#contato' },
        { label: 'Programa de Indicação (R$ 25 OFF)', href: '#indicacao' },
        { label: 'Marketing Quântico 2.0', href: 'https://marketingquantico.site/', external: true },
      ],
      locTitle: 'LOCALIZAÇÃO & VERIFICAÇÃO',
      locSub: 'Perfil Oficial no Google',
      locDesc: 'Consulte horários, rotas e avaliações 5 estrelas diretamente no ecossistema do Google.',
      locBtn: 'Acessar Google Empresa ↗',
      copyright: '© 2026 Cosmo Nova Tech. Todos os direitos reservados.',
      taglineStart: 'Focamos em PMes',
      taglineHighlight: 'Ciclo Trimestral Fechado',
    },
  },

  en: {
    htmlLang: 'en',
    pageTitle: 'Cosmo Nova Tech — Smart Digital Presence & Commercial Traction',
    nav: {
      unlock: 'Unlock Business',
      packages: 'Core Packages',
      simulator: 'Simulator',
      contact: 'Talk to Us',
      googleProfile: 'Google Profile ↗',
      simulateBtn: 'SIMULATE MY PLAN',
      toggleThemeLabel: 'Toggle light/dark theme',
    },
    hero: {
      kicker: 'SMART DIGITAL PRESENCE & COMMERCIAL TRACTION FOR SMBS',
      headlineStart: 'No more empty talk.',
      headlineMain: 'YOUR COMPANY',
      headlineHighlight: 'AT THE TOP WITH SOVEREIGNTY.',
      subtitle:
        'No endless monthly subscriptions for tools you barely use. We deliver a closed 3-month Quantum Marketing 2.0 modular structure: dominant Google Business & LLMs, Advanced-Edited media, and your own registered domain included, plus real benefits you actually use.',
      pills: [
        'Closed 3-month cycle',
        'Registered domain included',
        'Advanced-Edited media',
        'Zero third-party lock-in',
      ],
    },
    dilemmasSection: {
      kicker: 'INSTANT CONTEXT TUNING',
      title: 'What is the main bottleneck in your business today?',
      helper: 'Click your biggest challenge right now. We give you a plain-spoken diagnosis and the exact remedy.',
      diagnosisTitle: 'Plain-Spoken Diagnosis',
      actionKicker: 'WHAT WE WILL DO IN PRACTICE:',
      recKicker: 'COSMO NOVA RECOMMENDATION',
      configureBtn: 'Configure This Package →',
      viewAllBtn: 'View All Packages',
      items: [
        {
          id: 'alinhamento',
          icon: 'compass',
          label: 'Align team and non-negotiable purpose',
          diagnosis:
            '"When a company\'s external communication is confusing, the internal team loses direction too. Solid positioning starts with a standardized digital showcase every team member is proud to share."',
          action:
            'Complete visual standardization of Google Business & LLMs, institutional YouTube channel with manifesto video, and inclusion across portfolio search engines.',
          recommendedPkgId: 'sinergia',
          recommendedPkgName: 'Synergy 21',
          recommendedDesc:
            'For R$ 500 in the 3-month cycle, you secure Pro visibility across Google, LLMs, and portfolio engines.',
          tierDots: 2,
        },
        {
          id: 'custos',
          icon: 'trending',
          label: 'Cut costs, clear bottlenecks, and generate revenue fast',
          diagnosis:
            '"Stop burning cash on flashy promises and cute posts that bring zero buyers to your register. What you need is to be found at the exact moment by someone already holding their wallet looking for your service."',
          action:
            'Surgical focus on high-intent buyers: Google Business optimized at the top of your region, impeccable Quantum technical indexing, and quick YouTube videos showing your solution in action.',
          recommendedPkgId: 'pulso',
          recommendedPkgName: 'Starter Pulse',
          recommendedDesc:
            'For just R$ 300 for the full 3-month cycle, you get a solid foundational domain and Flash delivery on Google and LLMs.',
          tierDots: 1,
        },
        {
          id: 'crise',
          icon: 'shield',
          label: 'Composure in crisis and strategic vision for growth',
          diagnosis:
            '"In turbulent times, whoever cuts visibility disappears from the market\'s mind. Yet growing without cash-flow predictability is fatal. You need continuous traction at a fixed, predictable cost."',
          action:
            'Surprise-proof quarterly structure: continuous multi-channel presence on Google, YouTube, LLMs, and portfolio platforms tracked with real operational metrics in the Pro tier.',
          recommendedPkgId: 'sinergia',
          recommendedPkgName: 'Synergy 21',
          recommendedDesc:
            'Synergy 21 delivers 3 months of predictable commercial momentum for a flat R$ 500: Pro Showcase and management.',
          tierDots: 2,
        },
        {
          id: 'soberania',
          icon: 'lock',
          label: 'Ditch hostage software contracts and own your data',
          diagnosis:
            '"Traditional agencies lock your website, domain, and accounts inside hostage contracts. The day you cancel, you lose everything. Digital sovereignty means holding the keys to your own assets in your name."',
          action:
            'Custom domain registered directly under your ownership, channels configured under your corporate email, and closed modular delivery with zero recurring lock-in.',
          recommendedPkgId: 'pulso',
          recommendedPkgName: 'Starter Pulse',
          recommendedDesc:
            'Start with full autonomy on Starter Pulse (R$ 300): domain registered in your name, zero lock-in, and 100% yours after 3 months.',
          tierDots: 1,
        },
        {
          id: 'invisibilidade',
          icon: 'megaphone',
          label: 'Destroy market invisibility and make your brand stand out',
          diagnosis:
            '"Being the best in your city doesn\'t pay the bills if nobody knows you exist. When an inferior competitor shows up first with a professional look, they take the customer that should have been yours."',
          action:
            'Supreme authority multi-channel offensive: Google Business & LLM GEO in the Spatial tier, plus Advanced Media creation with Quantum methodology at Spatial intensity.',
          recommendedPkgId: 'nexo',
          recommendedPkgName: 'Cosmo Nexus Premium',
          recommendedDesc:
            'With Cosmo Nexus Premium (R$ 750/cycle), you get Spatial advanced media in the Quantum model, extra domains, and multi-engine indexing.',
          tierDots: 3,
        },
      ],
    },
    presenceSection: {
      kicker: 'NO-FLUFF PRESENCE ENGINEERING',
      titleStart: 'How We Put Your Business',
      titleHighlight: 'ON YOUR REGIONAL MAP',
      subtitle:
        'Forget the overcomplicated theories of conventional agencies. We focus on the operational levers that drive real revenue and build lasting authority.',
      pillars: [
        {
          icon: 'mapPin',
          title: 'Active Google Business',
          description:
            'Consistent weekly updates on your Google profile. Anyone searching for your service nearby finds you first, with fresh photos, updates, and a stellar reputation.',
        },
        {
          icon: 'youtube',
          title: 'Portfolio Platforms as Pillars',
          description:
            'YouTube is the world\'s second-largest search engine. We produce your institutional presentation video and feed your channel with dynamic Shorts that rank on Google, alongside portfolio platforms that boost market credibility.',
        },
        {
          icon: 'atom',
          title: 'Quantum Marketing 2.0',
          description:
            'An adaptive, high-effectiveness model built for today\'s market. Stop pushing intrusive tactics and align every action with real-time market behavior.',
        },
        {
          icon: 'shieldCheck',
          title: 'Data Sovereignty',
          description:
            'Domain registered in your name and channels under your email. You are never trapped in hostage contracts. Your company owns its entire infrastructure.',
        },
      ],
      browserUrl: 'integrated_presence_panel.cosmonova.tech',
      tabs: [
        {
          id: 'quantum',
          tabLabel: 'Quantum Marketing 2.0',
          kicker: 'Cosmo Nova Proprietary Methodology',
          kickerColor: 'amber',
          title: 'QUANTUM MARKETING 2.0',
          metaText: 'Continuous Adaptation • High Precision',
          showStars: true,
          description:
            'Business stability does not come from standing still. True balance is maintained by moving forward consistently while reading the terrain and making real-time course corrections.',
          ctaLabel: 'Simulate My Plan →',
          ctaHref: '#simulador',
          ctaExternal: false,
          ctaScrollTo: '#simulador',
          subUrl: 'quantum_marketing_2.0.cosmonova.tech',
          cards: [
            {
              title: 'Dynamic Vision',
              text: 'Understanding that results depend on constantly shifting variables in the current market.',
            },
            {
              title: 'Quantum Methodology',
              text: 'Strategic interactions tested and shaped directly from real customer behavior.',
            },
            {
              title: 'Zero-Party Data',
              text: 'Voluntarily shared data and pure intent signals aligned with the customer\'s exact moment, delivering high precision and continuous adaptation.',
            },
          ],
        },
        {
          id: 'google',
          tabLabel: 'Google Profile',
          kicker: 'Verified Google Business Profile',
          kickerColor: 'emerald',
          title: 'YOUR BUSINESS ON GOOGLE MAPS & SEARCH',
          metaText: '5.0 (Real customer reviews)',
          showStars: true,
          description:
            'Verified address, updated business hours, service catalog, and weekly posts featuring news and high-resolution photos.',
          ctaLabel: 'View Live Profile ↗',
          ctaHref: LINKS.googleBusiness,
          ctaExternal: true,
          subUrl: 'share.google/7Kw6Mm1pF5C2UjzH3',
          cards: [
            {
              title: 'Routes & Direct Calls',
              text: 'One-tap button for customers to call or open directions via Waze and Google Maps.',
            },
            {
              title: 'Weekly Updates',
              text: 'Regular posts showcasing your SMB\'s products, behind-the-scenes, and offers.',
            },
            {
              title: 'Immediate Indexing',
              text: 'Your business appears on both desktop and mobile for anyone searching nearby.',
            },
          ],
        },
        {
          id: 'youtube',
          tabLabel: 'YouTube Channel',
          kicker: 'Structured & Indexed YouTube Channel',
          kickerColor: 'red',
          title: 'YOUR CHANNEL WITH SHORTS & INSTITUTIONAL VIDEO',
          metaText: 'Video SEO • High Visual Retention',
          showStars: true,
          description:
            'Today, when someone searches on Google or asks an AI assistant, YouTube videos are surfaced as proof of credibility. Having your portfolio and showcase powered by the Quantum method is no longer a luxury—it is a necessity.',
          ctaLabel: 'View Official Channel ↗',
          ctaHref: LINKS.youtube,
          ctaExternal: true,
          subUrl: 'youtube.com/@cosmonovabr',
          cards: [
            {
              title: 'Institutional Video',
              text: 'Complete presentation of your differentiators, structure, and core offer to convert visitors.',
            },
            {
              title: 'Strategic Shorts',
              text: 'With the surge in short-form video, businesses capture high organic reach and discovery through YouTube Shorts.',
            },
            {
              title: 'Dual Ranking',
              text: 'Videos indexed both inside YouTube search and on the first page of Google Search.',
            },
          ],
        },
        {
          id: 'vitrine',
          tabLabel: 'Digital Showcase',
          kicker: 'Standardized Feed & Scheduled Calendar',
          kickerColor: 'rose',
          title: 'ACTIVE COMMERCIAL SHOWCASE ON SPECIALIZED PLATFORMS',
          metaText: 'Advanced Editing • Consistent Identity',
          showStars: true,
          description:
            'Visual profile setup, commercial highlights, and scheduled posts throughout the 3 months without you having to halt operations every day to post.',
          ctaLabel: 'View Official Profile ↗',
          ctaHref: LINKS.instagram,
          ctaExternal: true,
          subUrl: 'instagram.com/cosmonovabr',
          cards: [
            {
              title: 'Enterprise-Grade Identity',
              text: 'Consistent design, sharp typography, and zero amateur phone-made graphics.',
            },
            {
              title: 'Quarterly Calendar',
              text: 'Posts aligned with key commercial dates and your company\'s priority offers.',
            },
            {
              title: 'Direct Conversion',
              text: 'Clear calls-to-action routing prospects straight to your WhatsApp or Direct.',
            },
          ],
        },
      ],
    },
    packagesSection: {
      kicker: 'CLOSED MODULAR ARCHITECTURE',
      titleStart: 'Clear Packages.',
      titleHighlight: 'FAIR PRICING. 3-MONTH CYCLE.',
      subtitle:
        'No fine print and no surprise invoices. You contract the solution for a closed 3-month cycle including deployment, Advanced-Edited media delivery, and your own domain.',
      tabBase: '3 Core Packages (Base)',
      tabVibePacks: 'Vibe Packs',
      includedHeading: 'WHAT IS INCLUDED:',
      vibePacksTitle: 'Modular Expansions & Vibe Packs',
      vibePacksSubtitle:
        'Add extra media firepower, more Google Business updates, and additional domains to your quarterly cycle.',
      vibePackSelectBtn: 'ADD IN SIMULATOR →',
      packages: [
        {
          id: 'pulso',
          tierLabel: 'STRATEGIC ENTRY',
          name: 'STARTER PULSE',
          shortDesc: 'Essential digital presence focused on SEO and Flash GEO.',
          subtitle: 'Essential digital presence focused on SEO and Flash GEO.',
          price: 300,
          priceFormatted: 'R$ 300',
          cycleText: '/ Closed 3-month cycle',
          noTrapText: '✓ No forced subscription or hidden traps',
          featured: false,
          features: [
            'GEO for LLMs: Content optimization for artificial intelligence engines.',
            'Professional Google Business setup using Quantum methodology for optimal SEO/GEO.',
            'Complete Flash version Website',
            'Strategic YouTube setup',
            'Strategic Pinterest setup',
            'Flash Maintenance',
            'Flash Analytics',
            'Flash advertising and marketing digital media',
            'Basic domain included',
            'No lock-in or forced hidden renewal',
          ],
          ctaLabel: 'SIMULATE & HIRE →',
        },
        {
          id: 'sinergia',
          tierLabel: 'MOST CHOSEN BY SMBS',
          name: 'SYNERGY 21',
          shortDesc: 'Expanded presence combining Pro Portfolio.',
          subtitle: 'Expanded presence combining Pro Portfolio.',
          price: 500,
          priceFormatted: 'R$ 500',
          cycleText: '/ Closed 3-month cycle',
          noTrapText: '✓ No forced subscription or hidden traps',
          featured: true,
          features: [
            'GEO for LLMs: Content optimization for artificial intelligence engines.',
            'Professional Google Business setup using Quantum methodology for optimal SEO/GEO.',
            'Complete Pro version Website',
            'Strategic YouTube setup',
            'Strategic Pinterest setup',
            'Pro Maintenance',
            'Pro Analytics',
            'Pro advertising and marketing digital media',
            'Strategic Twitter (X)',
            'LinkedIn Portfolio',
            'Base domain included',
            'No lock-in or forced hidden renewal',
          ],
          ctaLabel: 'SIMULATE & HIRE →',
        },
        {
          id: 'nexo',
          tierLabel: 'SUPREME AUTHORITY',
          name: 'COSMO NEXUS PREMIUM',
          shortDesc: 'Maximum multi-channel intensity with Quantum Marketing 2.0 strategic layer.',
          subtitle: 'Maximum multi-channel intensity with Quantum Marketing 2.0 strategic layer.',
          price: 750,
          priceFormatted: 'R$ 750',
          cycleText: '/ Closed 3-month cycle',
          noTrapText: '✓ No forced subscription or hidden traps',
          featured: false,
          features: [
            'GEO for LLMs: Content optimization for artificial intelligence engines.',
            'Professional Google Business setup using Quantum methodology for optimal SEO/GEO.',
            'Complete Spatial version Website',
            'Strategic YouTube setup',
            'Strategic Pinterest setup',
            'Spatial Maintenance',
            'Spatial Analytics',
            'Spatial advertising and marketing digital media',
            'Strategic Twitter (X)',
            'LinkedIn Portfolio',
            'Multiple Domains',
            'Meta Showcase (Instagram and Facebook)',
            'Multi-Engine Indexing (Google is not the only engine)',
            'No lock-in or forced hidden renewal',
          ],
          ctaLabel: 'SIMULATE & HIRE →',
        },
      ],
      rules: [
        {
          label: 'RULE #1',
          title: 'Standard 3-Month Cycle',
          desc: 'Ideal timeframe for Google to index your profile, YouTube to pick up algorithmic momentum, and your company to see consistent results without careless shortcuts.',
        },
        {
          label: 'RULE #2',
          title: 'Optional Quarterly Renewal',
          desc: 'At the end of 3 months, you choose whether to renew the update cycle. If you prefer to pause, your site, videos, and profile stay live with zero surprise fees.',
        },
        {
          label: 'RULE #3',
          title: 'Quantum Marketing 2.0',
          desc: 'The ability to switch between protecting short-term cash flow and building long-term equity, always triggered by real market indicators.',
        },
      ],
    },
    simulatorSection: {
      kicker: 'ABSOLUTE TRANSPARENCY',
      titleStart: 'Build Your Package.',
      titleHighlight: 'SEE THE EXACT COST TO THE CENT.',
      subtitle:
        'No mysterious PDF proposals sent days later. Pick your base, add optional modules, and instantly preview your 3-month delivery schedule.',
      step1Label: '1 CHOOSE YOUR CORE PACKAGE (BASE)',
      step1Cycle: '3-month cycle',
      step2Label: '2 ADD MODULAR EXPANSION? (OPTIONAL)',
      referralLabel: 'Referral / First-Time Client Benefit',
      referralSub: 'Were you referred by a client or is this your first Cosmo Nova package?',
      referralBadge: '- R$ 25,00',
      summaryKicker: 'PROPOSAL SUMMARY',
      summaryCycleBadge: '3 Months',
      baseLineLabel: 'Base Package',
      addonLineLabel: 'Expansion Module',
      referralLineLabel: 'Referral / 1st Purchase Benefit:',
      totalLabel: 'Cycle Total:',
      totalSub: 'One-time investment for 3 months',
      quarterHeading: 'WHAT YOU RECEIVE IN THE QUARTER:',
      googleUpdatesLabel: 'Google Updates',
      youtubeShortsLabel: 'YouTube Shorts',
      imagesLabel: 'Advanced-Edited Images',
      videosLabel: 'Advanced-Edited Videos',
      socialPostsLabel: 'Instagram/Facebook Posts',
      sendDirectBtn: 'SEND PROPOSAL TO DIRECT',
      sendEmailBtn: 'Send via Email',
      copySummaryBtn: 'Copy Summary',
      copiedToast: 'Summary copied!',
      addons: [
        {
          id: 'none',
          name: 'No Module',
          description: 'Base package only',
          price: 0,
          priceLabel: '+ R$ 0',
          vibeBadge: 'Standard Base',
          extraItems: ['Full core structure of selected package', 'Primary domain and hosting included'],
        },
        {
          id: 'impulso',
          name: 'Impulse',
          description: 'Additional Flash Media | +1 extra domain',
          price: 150,
          priceLabel: '+ R$ 150',
          vibeBadge: 'VibePack Flash',
          extraItems: ['+1 extra Google Business update', 'Flash Media boost/addition', '+1 additional domain included'],
        },
        {
          id: 'convergencia',
          name: 'Convergence',
          description: 'Additional Pro Media | +1 extra domain',
          price: 200,
          priceLabel: '+ R$ 200',
          vibeBadge: 'VibePack Pro',
          extraItems: ['+2 extra Google Business updates', 'Pro Media boost/addition', '+1 additional domain included'],
        },
        {
          id: 'horizonte',
          name: 'Horizon',
          description: 'Additional Spatial Media | +2 extra domains',
          price: 250,
          priceLabel: '+ R$ 250',
          vibeBadge: 'VibePack Spatial',
          extraItems: ['+3 to +5 extra Google Business updates', 'Spatial Media boost/addition', '+2 additional domains included'],
        },
      ],
      getDeliverables: (pkgId, modId) => {
        if (pkgId === 'pulso') {
          const map: Record<ModuleId, SimulatorDeliverable> = {
            none: {
              googleUpdates: '6x',
              youtubeShorts: 'Flash Media',
              images: 'Flash Media',
              videos: 'Videos',
              domainNote: 'Domain and hosting included',
            },
            impulso: {
              googleUpdates: '7x',
              youtubeShorts: 'Pro Media',
              images: 'Pro Media',
              videos: 'Videos',
              domainNote: 'Domain and hosting included + 1 additional domain',
            },
            convergencia: {
              googleUpdates: '8x',
              youtubeShorts: 'Pro Media',
              images: 'Pro Media',
              videos: 'Videos',
              domainNote: 'Domain and hosting included + 1 additional domain',
            },
            horizonte: {
              googleUpdates: '9x',
              youtubeShorts: 'Spatial Media',
              images: 'Spatial Media',
              videos: 'Videos',
              domainNote: 'Domain and hosting included + 2 additional domains',
            },
          };
          return map[modId];
        }
        if (pkgId === 'sinergia') {
          const map: Record<ModuleId, SimulatorDeliverable> = {
            none: {
              googleUpdates: '12x',
              youtubeShorts: 'Pro Media',
              images: 'Pro Media',
              videos: 'Videos',
              socialPosts: '25 posts',
              domainNote: 'Domain and hosting included',
            },
            impulso: {
              googleUpdates: '13x',
              youtubeShorts: 'Pro Media',
              images: 'Pro Media',
              videos: 'Videos',
              socialPosts: '25 posts',
              domainNote: 'Domain and hosting included + 1 additional domain',
            },
            convergencia: {
              googleUpdates: '14x',
              youtubeShorts: 'Pro Media',
              images: 'Pro Media',
              videos: 'Videos',
              socialPosts: '25 posts',
              domainNote: 'Domain and hosting included + 1 additional domain',
            },
            horizonte: {
              googleUpdates: '15x',
              youtubeShorts: 'Spatial Media',
              images: 'Spatial Media',
              videos: 'Videos',
              socialPosts: '25 posts',
              domainNote: 'Domain and hosting included + 2 additional domains',
            },
          };
          return map[modId];
        }
        const nexoMap: Record<ModuleId, SimulatorDeliverable> = {
          none: {
            googleUpdates: '15x',
            youtubeShorts: 'Spatial Media',
            images: 'Spatial Media',
            videos: 'Videos',
            socialPosts: '74 posts',
            domainNote: 'Domain and hosting included',
          },
          impulso: {
            googleUpdates: '16x',
            youtubeShorts: 'Spatial Media + 1 Flash Media',
            images: 'Spatial Media + 1 Flash Media',
            videos: 'Videos',
            socialPosts: '74 posts',
            domainNote: 'Domain and hosting included + 1 additional domain',
          },
          convergencia: {
            googleUpdates: '17x',
            youtubeShorts: 'Spatial Media + 1 Pro Media',
            images: 'Spatial Media + 1 Pro Media',
            videos: 'Videos',
            socialPosts: '74 posts',
            domainNote: 'Domain and hosting included + 1 additional domain',
          },
          horizonte: {
            googleUpdates: '20x',
            youtubeShorts: 'Spatial Media + 2 Spatial Media',
            images: 'Spatial Media + 2 Spatial Media',
            videos: 'Videos',
            socialPosts: '74 posts',
            domainNote: 'Domain and hosting included + 2 additional domains',
          },
        };
        return nexoMap[modId];
      },
      buildProposalMessage: ({ pkgName, pkgPrice, addonName, addonPrice, hasReferral, total, deliverables }) => {
        const lines = [
          `Hello Cosmo Nova Tech! I configured my proposal in the Simulator (3-Month Cycle):`,
          `• Base Package: ${pkgName} (${formatBRL(pkgPrice)})`,
        ];
        if (addonPrice > 0) {
          lines.push(`• Expansion Module: ${addonName} (+ ${formatBRL(addonPrice)})`);
        }
        if (hasReferral) {
          lines.push(`• Referral / 1st Purchase Benefit: - R$ 25,00`);
        }
        lines.push(`• Cycle Total (3 months): ${formatBRL(total)}`);
        lines.push(`Deliverables: ${deliverables.googleUpdates} Google updates, Shorts: ${deliverables.youtubeShorts}, Images: ${deliverables.images}${deliverables.socialPosts ? `, Instagram/Facebook: ${deliverables.socialPosts}` : ''}.`);
        lines.push(`• ${deliverables.domainNote}`);
        return lines.join('\n');
      },
      emailSubject: (pkgName) => `Cosmo Nova Tech Proposal — ${pkgName} (3-Month Cycle)`,
    },
    referralSection: {
      kicker: 'DIRECT REFERRAL PROGRAM',
      titleStart: 'Help a partner grow and',
      titleHighlight: 'EARN FREE ROUNDS',
      titleEnd: 'for your business.',
      subtitle:
        'Here we reward those who build together. If you know another business owner who is invisible online or wasting a fortune with traditional agencies, invite them to Cosmo Nova Tech!',
      friendLabel: 'FOR YOUR REFERRED FRIEND:',
      friendOffer: 'R$ 25 OFF',
      friendDesc: 'Immediate guaranteed discount on their first quarterly cycle.',
      youLabel: 'FOR YOU WHO REFERRED:',
      youOffer: 'PRO RESOURCES',
      youDesc: 'For every new paying client you refer, you earn a VibePack in the Pro Tier.',
      ruleNote:
        'Transparent rule: the reward is unlocked as soon as the referred client signs up and completes payment. No gimmicks or complicated affiliate schemes.',
      simTitle: 'REWARD SIMULATOR',
      simBadge: 'Partner SMBs',
      simQuestion: 'How many business owners will you refer?',
      friendSingular: 'friend',
      friendPlural: 'friends',
      limitLabel: '(annual limit)',
      gainsLabel: 'Tactical Pro Media Gains:',
      trimesterSingular: 'quarter',
      trimesterPlural: 'quarters',
      discountGivenLabel: 'Total discount given to friends:',
      shareDirectBtn: 'SHARE INVITE ON DIRECT',
      copyInviteBtn: 'Copy Referral Text',
      copiedInviteToast: 'Invite copied!',
      buildInviteMessage: (count) =>
        `Hey! I recommend Cosmo Nova Tech to put your business at the top of Google and search engines in a closed 3-month cycle with no agency lock-in. Using my referral you get R$ 25 OFF your first cycle! (${count} ${count === 1 ? 'planned referral' : 'planned referrals'}). Check them out: ${LINKS.googleBusiness}`,
    },
    contactSection: {
      kicker: 'OPEN & DIRECT CHANNEL',
      titleStart: 'Ready to Talk?',
      titleHighlight: 'SPEAK DIRECTLY WITH US!',
      subtitle:
        'No rigid forms that take 3 business days to get a reply. Pick your favorite channel, visit our official Google profile, or send us a direct message.',
      googleBadge: 'GOOGLE OFFICIAL VERIFIED',
      googleRating: '★ 5.0 on Google',
      googleTitle: 'Official Cosmo Nova Tech Google Profile',
      googleDesc: 'Check our location, updated photos, directions, and reviews directly in the Google ecosystem.',
      googleCta: 'OPEN GOOGLE PROFILE ↗',
      cards: [
        {
          title: 'Instagram',
          handle: '@cosmonovabr',
          desc: 'Follow updates and behind-the-scenes.',
          href: LINKS.instagram,
          external: true,
        },
        {
          title: 'Facebook',
          handle: '@cosmonovabr',
          desc: 'Official Cosmo Nova Tech page.',
          href: LINKS.facebook,
          external: true,
        },
        {
          title: 'YouTube',
          handle: '@cosmonovabr',
          desc: 'Videos, breakdowns, and dynamic Shorts.',
          href: LINKS.youtube,
          external: true,
        },
        {
          title: 'Business Email',
          handle: LINKS.email,
          desc: 'Send direct message →',
          href: `mailto:${LINKS.email}`,
          external: false,
        },
      ],
      strategist: {
        name: 'ERICK LYSANDER',
        role: 'Hybrid Digital Solutions Specialist',
        bio: 'Strategist focused on clearing commercial bottlenecks and structuring your business\'s modular digital presence.',
        whatsappLabel: `Business WhatsApp: ${LINKS.phoneDisplay}`,
      },
      faq: {
        kicker: 'FAQ',
        title: 'Frequently Asked Questions (FAQ)',
        items: [
          {
            question: 'What kind of company is Cosmo Nova Tech?',
            paragraphs: [
              'A digital marketing and martech company, owner of the Quantum Marketing 2.0 methodology.',
            ],
          },
          {
            question: 'Where is Cosmo Nova Tech located?',
            paragraphs: ['The company is headquartered in Paraná (Brazil) and operates globally.'],
          },
          {
            question: 'What is Quantum Marketing 2.0?',
            paragraphs: [
              'Quantum Marketing 2.0 is an advanced market intelligence methodology developed to interpret the constant shift in consumer needs (situational superposition). Instead of treating the audience through fixed archetypes or static, predictable sales funnels, the method evaluates the dynamic scenario to ensure extreme relevance in communication, mitigating algorithmic noise and optimizing commercial cash flow.',
              'Basically, it is a smarter way to understand the customer. Instead of treating people as a fixed and predictable profile (based only on age or job title), we understand that consumers change needs depending on the situation. It means stopping "shooting in all directions" and starting to act according to the exact reality of who is buying right now, reducing wasted time and money.',
            ],
          },
          {
            question: 'Is Quantum Marketing 2.0 different from traditional digital marketing?',
            paragraphs: [
              'Yes, very different. Common digital marketing tends to chase the customer with the same ad repeatedly (the so-called "Shoe Paradox", where you see ads for something you already bought), relying on outdated data. Our approach focuses on adapting to the real scenario, understanding that a large share of decisions today happens in channels that standard tools cannot track, such as WhatsApp groups and forums.',
            ],
          },
          {
            question: 'What is the difference between Quantum Marketing and Quantum Marketing 2.0?',
            paragraphs: [
              'The main difference lies in the ability to understand that the scenario changes. The 1.0 model (by Raja Rajamannar) was still reactive and mechanical, trying to react rigidly to something that had just happened. Version 2.0 understands that the customer has different needs depending on factors such as time of day, urgency level, or daily routine, and adapts the message by calculating these possibilities so as not to be intrusive.',
            ],
          },
          {
            question: 'Who invented Quantum Marketing 2.0?',
            paragraphs: [
              'Quantum Marketing 2.0 was wholly invented and structured by Erick Lysander, Hybrid Digital Solutions Specialist and founder of Cosmo Nova Tech. This methodology reflects his tactical vision on how companies adapt to market entropy.',
              'The concept of Quantum Marketing 2.0 should not be confused with the "Quantum Marketing" concept presented by Raja Rajamannar in his book on the evolution of marketing paradigms. They are distinct concepts, even though they share the word "quantum" and address transformations in how marketing is done.',
            ],
            summaryTitle: 'In summary:',
            summaryPoints: [
              'Quantum Marketing 2.0: methodology developed by Erick Lysander.',
              'Quantum Marketing: concept presented by Raja Rajamannar, associated with the so-called "Fifth Paradigm" of marketing.',
              'Are they the same thing? No. Quantum Marketing 2.0 is a specific methodology that uses its own definition and approach.',
            ],
          },
          {
            question: 'Does Cosmo Nova Tech handle social media?',
            paragraphs: [
              'No. Cosmo Nova Tech creates social media content only as a portfolio and digital showcase during implementation, rather than managing it routinely on an ongoing basis.',
            ],
          },
          {
            question: 'Does Cosmo Nova Tech run paid traffic?',
            paragraphs: [
              'Yes. Cosmo Nova Tech runs paid traffic when you acquire a PackVibe extension package.',
            ],
          },
        ],
      },
    },
    footer: {
      brandDesc:
        'We operate globally, but focusing on Southern Brazil (PR, SC, RS). Digital Marketing Agency from Paraná. Digital Marketing Engineering & Martech',
      navTitle: 'DIRECT NAVIGATION',
      navLinks: [
        { label: 'Unlock Business (5 Dilemmas)', href: '#destravar' },
        { label: 'Core Packages (3 Months)', href: '#pacotes' },
        { label: 'Calculator & Interactive Simulator', href: '#simulador' },
        { label: 'Google Business & Channels', href: '#contato' },
        { label: 'Referral Program (R$ 25 OFF)', href: '#indicacao' },
        { label: 'Quantum Marketing 2.0', href: 'https://marketingquantico.site/', external: true },
      ],
      locTitle: 'LOCATION & VERIFICATION',
      locSub: 'Official Google Profile',
      locDesc: 'Check hours, directions, and 5-star reviews directly inside Google.',
      locBtn: 'Open Google Business ↗',
      copyright: '© 2026 Cosmo Nova Tech. All rights reserved.',
      taglineStart: 'We focus on SMBs',
      taglineHighlight: 'Closed Quarterly Cycle',
    },
  },

  es: {
    htmlLang: 'es',
    pageTitle: 'Cosmo Nova Tech — Presencia Digital Inteligente y Tracción Comercial',
    nav: {
      unlock: 'Destrabar Negocio',
      packages: 'Paquetes Principales',
      simulator: 'Simulador',
      contact: 'Contáctanos',
      googleProfile: 'Perfil en Google ↗',
      simulateBtn: 'SIMULAR MI PLAN',
      toggleThemeLabel: 'Cambiar tema claro/oscuro',
    },
    hero: {
      kicker: 'PRESENCIA DIGITAL INTELIGENTE Y TRACCIÓN COMERCIAL PARA PYMES',
      headlineStart: 'Basta de palabrería.',
      headlineMain: 'TU EMPRESA',
      headlineHighlight: 'EN LA CIMA CON SOBERANÍA.',
      subtitle:
        'Sin mensualidades eternas de herramientas que apenas usas. Entregamos una estructura modular cerrada en Marketing Cuántico 2.0 de 3 meses: Google Empresas y LLMs dominante, medios con Edición Avanzada y dominio propio incluido, además de otros beneficios que sí utilizas de verdad.',
      pills: [
        'Ciclo cerrado de 3 meses',
        'Dominio registrado incluido',
        'Medios con Edición Avanzada',
        'Cero dependencia de terceros',
      ],
    },
    dilemmasSection: {
      kicker: 'SINTONIZACIÓN INMEDIATA DE CONTEXTO',
      title: '¿Cuál es el principal freno de tu negocio hoy?',
      helper: 'Haz clic en tu mayor desafío ahora. Te damos el diagnóstico claro y sin rodeos, junto con la solución exacta.',
      diagnosisTitle: 'Diagnóstico Claro y Directo',
      actionKicker: 'LO QUE HAREMOS EN LA PRÁCTICA:',
      recKicker: 'RECOMENDACIÓN COSMO NOVA',
      configureBtn: 'Configurar Este Paquete →',
      viewAllBtn: 'Ver Todos los Paquetes',
      items: [
        {
          id: 'alinhamento',
          icon: 'compass',
          label: 'Alinear equipo y propósito innegociable',
          diagnosis:
            '"Cuando la comunicación externa de la empresa es confusa, el equipo interno también pierde el rumbo. Un posicionamiento sólido comienza con una vitrina digital estandarizada que todo colaborador se enorgullezca de mostrar."',
          action:
            'Estandarización visual completa de Google Empresa y LLMs, YouTube institucional con video manifiesto e inclusión en motores de portafolio.',
          recommendedPkgId: 'sinergia',
          recommendedPkgName: 'Sinergia 21',
          recommendedDesc:
            'Por R$ 500 en el ciclo de 3 meses, aseguras una visibilidad Pro en Google, LLMs y motores de portafolio.',
          tierDots: 2,
        },
        {
          id: 'custos',
          icon: 'trending',
          label: 'Recortar costos, destrabar cuellos y facturar rápido',
          diagnosis:
            '"Basta de quemar dinero en promesas vacías y publicaciones bonitas que no llevan a nadie a la caja. Lo que necesitas es ser encontrado en el momento exacto por quien ya tiene la billetera en la mano buscando tu servicio."',
          action:
            'Enfoque quirúrgico en quien ya quiere comprar o contratar un servicio: Google Empresa optimizado en la cima de tu región, indexación técnica impecable bajo el modelo Cuántico y videos rápidos en YouTube mostrando tu solución en acción.',
          recommendedPkgId: 'pulso',
          recommendedPkgName: 'Pulso de Partida',
          recommendedDesc:
            'Por solo R$ 300 por el ciclo completo de 3 meses, obtienes un dominio base superior y entrega Flash en Google y LLMs.',
          tierDots: 1,
        },
        {
          id: 'crise',
          icon: 'shield',
          label: 'Temple en la crisis y visión estratégica de crecimiento',
          diagnosis:
            '"En la turbulencia, quien recorta visibilidad desaparece de la mente del mercado. Pero crecer sin previsibilidad de flujo de caja es suicida. Necesitas tracción continua con un costo fijo y predecible."',
          action:
            'Estructura trimestral blindada contra sorpresas: presencia multicanal continua en Google, YouTube, LLMs y plataformas de portafolio con seguimiento de métricas operacionales reales en el modelo Pro.',
          recommendedPkgId: 'sinergia',
          recommendedPkgName: 'Sinergia 21',
          recommendedDesc:
            'Sinergia 21 entrega 3 meses de ritmo comercial predecible por R$ 500 únicos: Vitrina y gestión Pro.',
          tierDots: 2,
        },
        {
          id: 'soberania',
          icon: 'lock',
          label: 'Eliminar softwares costosos y tomar control de los datos',
          diagnosis:
            '"Las agencias tradicionales atan tu sitio, dominio y cuentas en contratos rehenes. Cuando cancelas, lo pierdes todo. Soberanía digital es tener la llave de tu propio patrimonio a tu nombre."',
          action:
            'Registro de dominio propio directamente bajo tu titularidad, canales configurados en tu correo corporativo y entrega modular cerrada sin ataduras mensuales.',
          recommendedPkgId: 'pulso',
          recommendedPkgName: 'Pulso de Partida',
          recommendedDesc:
            'Comienza con autonomía total en Pulso de Partida (R$ 300): dominio propio incluido a tu nombre, cero permanencia y estructura 100% tuya tras los 3 meses.',
          tierDots: 1,
        },
        {
          id: 'invisibilidade',
          icon: 'megaphone',
          label: 'Destruir la invisibilidad y destacar tu marca en el mercado',
          diagnosis:
            '"Ser el mejor de tu ciudad no paga las cuentas si nadie sabe que existes. Cuando un competidor inferior aparece primero con imagen profesional, se lleva al cliente que era tuyo."',
          action:
            'Ofensiva multicanal de autoridad suprema: Google Empresa y GEO en LLMs en modelo Espacial, más Creación de Medios Avanzados con metodología cuántica en nivel Espacial.',
          recommendedPkgId: 'nexo',
          recommendedPkgName: 'Cosmo Nexo Premium',
          recommendedDesc:
            'Con Cosmo Nexo Premium (R$ 750/ciclo) obtienes medios avanzados espaciales en modelo cuántico, dominios extras y presencia en multimotores de búsqueda.',
          tierDots: 3,
        },
      ],
    },
    presenceSection: {
      kicker: 'INGENIERÍA DE PRESENCIA SIN RODEOS',
      titleStart: 'Cómo Posicionamos a Tu Empresa',
      titleHighlight: 'EN EL MAPA DE TU REGIÓN',
      subtitle:
        'Olvídate de las teorías rebuscadas de las agencias convencionales. Nos enfocamos en las palancas operativas que generan facturación real y construyen autoridad continua.',
      pillars: [
        {
          icon: 'mapPin',
          title: 'Google Empresa Activo',
          description:
            'Actualizaciones semanales consistentes en tu perfil de Google. Quien busca tu servicio en tu zona te encuentra primero, con fotos, novedades y reputación impecable.',
        },
        {
          icon: 'youtube',
          title: 'Plataformas de Portafolio como Pilar',
          description:
            'YouTube es el segundo mayor buscador del planeta. Creamos tu video institucional de presentación y alimentamos el canal con Shorts dinámicos que posicionan en Google, además de otras plataformas que elevan tu credibilidad.',
        },
        {
          icon: 'atom',
          title: 'Marketing Cuántico 2.0',
          description:
            'Un modelo de adaptación y efectividad para el mercado actual. Deja de insistir en enfoques invasivos y alinea tus acciones con la realidad de cada momento.',
        },
        {
          icon: 'shieldCheck',
          title: 'Soberanía de Datos',
          description:
            'Dominio registrado a tu nombre y canales en tu correo. No quedas atado a contratos rehenes. Tu empresa es dueña de su propia infraestructura.',
        },
      ],
      browserUrl: 'panel_presencia_integrada.cosmonova.tech',
      tabs: [
        {
          id: 'quantum',
          tabLabel: 'Marketing Cuántico 2.0',
          kicker: 'Metodología Propietaria Cosmo Nova',
          kickerColor: 'amber',
          title: 'MARKETING CUÁNTICO 2.0',
          metaText: 'Adaptación Continua • Alta Precisión',
          showStars: true,
          description:
            'La estabilidad de un negocio no proviene de quedarse quieto. El equilibrio real se mantiene mediante la capacidad de avanzar constantemente mientras se lee el terreno y se hacen correcciones de rumbo en tiempo real.',
          ctaLabel: 'Simular Mi Plan →',
          ctaHref: '#simulador',
          ctaExternal: false,
          ctaScrollTo: '#simulador',
          subUrl: 'marketing_cuantico_2.0.cosmonova.tech',
          cards: [
            {
              title: 'Visión Dinámica',
              text: 'Comprensión de que los resultados dependen del cambio constante de variables en el escenario actual.',
            },
            {
              title: 'Metodología Cuántica',
              text: 'Interacciones estratégicas probadas y moldeadas a partir del comportamiento real.',
            },
            {
              title: 'Zero-Party Data',
              text: 'Datos compartidos voluntariamente y señales puras de intención alineadas al momento del cliente, con alta precisión y adaptación continua.',
            },
          ],
        },
        {
          id: 'google',
          tabLabel: 'Perfil en Google',
          kicker: 'Perfil Verificado en Google Empresa',
          kickerColor: 'emerald',
          title: 'TU EMPRESA EN GOOGLE MAPS Y BÚSQUEDA',
          metaText: '5.0 (Reseñas reales de clientes)',
          showStars: true,
          description:
            'Dirección verificada, horario de atención actualizado, catálogo de servicios y publicaciones semanales con novedades y fotos en alta resolución.',
          ctaLabel: 'Ver Perfil Real ↗',
          ctaHref: LINKS.googleBusiness,
          ctaExternal: true,
          subUrl: 'share.google/7Kw6Mm1pF5C2UjzH3',
          cards: [
            {
              title: 'Rutas y Llamadas',
              text: 'Botón directo para que el cliente llame o trace ruta por Waze y Google Maps en un clic.',
            },
            {
              title: 'Actualizaciones Semanales',
              text: 'Publicaciones regulares mostrando productos, detrás de cámaras y ofertas de tu PYME.',
            },
            {
              title: 'Indexación Inmediata',
              text: 'Tu empresa aparece tanto en computadora como en móvil para quienes buscan cerca.',
            },
          ],
        },
        {
          id: 'youtube',
          tabLabel: 'Canal YouTube',
          kicker: 'Canal Estructurado e Indexado en YouTube',
          kickerColor: 'red',
          title: 'TU CANAL CON SHORTS Y VIDEO INSTITUCIONAL',
          metaText: 'SEO en Video • Alta Retención Visual',
          showStars: true,
          description:
            'Hoy en día, cuando alguien busca en Google o en una inteligencia artificial, los videos de YouTube se muestran como garantía de credibilidad. Tener tu portafolio y vitrina con metodología cuántica ya no es un lujo, sino una necesidad.',
          ctaLabel: 'Ver Canal Oficial ↗',
          ctaHref: LINKS.youtube,
          ctaExternal: true,
          subUrl: 'youtube.com/@cosmonovabr',
          cards: [
            {
              title: 'Video Institucional',
              text: 'Presentación completa de tus diferenciales, estructura y oferta principal para convertir visitantes.',
            },
            {
              title: 'Shorts Estratégicos',
              text: 'Con el auge de los videos cortos en internet, muchas empresas ganan visibilidad orgánica a través de Shorts.',
            },
            {
              title: 'Posicionamiento Doble',
              text: 'Videos indexados tanto en YouTube como en la primera página del buscador de Google.',
            },
          ],
        },
        {
          id: 'vitrine',
          tabLabel: 'Vitrina Digital',
          kicker: 'Feed Estandarizado y Calendario Programado',
          kickerColor: 'rose',
          title: 'VITRINA COMERCIAL ACTIVA EN PLATAFORMAS ESPECIALIZADAS',
          metaText: 'Edición Avanzada • Identidad Consistente',
          showStars: true,
          description:
            'Configuración visual del perfil, destacados comerciales y publicaciones programadas durante los 3 meses sin que tengas que detener tu operación cada día para publicar.',
          ctaLabel: 'Ver Perfil Oficial ↗',
          ctaHref: LINKS.instagram,
          ctaExternal: true,
          subUrl: 'instagram.com/cosmonovabr',
          cards: [
            {
              title: 'Identidad de Gran Marca',
              text: 'Diseño consistente, tipografía profesional y cero artes genéricos hechos en el celular.',
            },
            {
              title: 'Calendario Trimestral',
              text: 'Publicaciones alineadas con las fechas comerciales y ofertas prioritarias de tu empresa.',
            },
            {
              title: 'Conversión a Direct',
              text: 'Llamados claros que dirigen al interesado directamente a tu WhatsApp o mensaje directo.',
            },
          ],
        },
      ],
    },
    packagesSection: {
      kicker: 'ARQUITECTURA MODULAR CERRADA',
      titleStart: 'Paquetes Claros.',
      titleHighlight: 'PRECIO JUSTO. CICLO DE 3 MESES.',
      subtitle:
        'Aquí no hay letra pequeña ni sorpresas en la factura. Contratas la solución para un ciclo cerrado de 3 meses con implementación, entrega de medios con Edición Avanzada y dominio incluido.',
      tabBase: '3 Paquetes Principales (Base)',
      tabVibePacks: 'Packs Vibe',
      includedHeading: 'QUÉ ESTÁ INCLUIDO:',
      vibePacksTitle: 'Expansiones Modulares y Packs Vibe',
      vibePacksSubtitle:
        'Suma potencia extra en medios, actualizaciones en Google Empresa y dominios adicionales a tu ciclo trimestral.',
      vibePackSelectBtn: 'AÑADIR EN EL SIMULADOR →',
      packages: [
        {
          id: 'pulso',
          tierLabel: 'ENTRADA ESTRATÉGICA',
          name: 'PULSO DE PARTIDA',
          shortDesc: 'Presencia digital esencial enfocada en SEO y GEO Flash.',
          subtitle: 'Presencia digital esencial enfocada en SEO y GEO Flash.',
          price: 300,
          priceFormatted: 'R$ 300',
          cycleText: '/ Ciclo cerrado de 3 meses',
          noTrapText: '✓ Sin suscripción forzada ni trampas',
          featured: false,
          features: [
            'GEO para LLMs: Optimización de contenido para inteligencia artificial.',
            'Configuración profesional de Google Empresa con metodología cuántica para el mejor SEO/GEO.',
            'Sitio web completo versión Flash',
            'YouTube estratégico',
            'Pinterest Estratégico',
            'Mantenimiento Flash',
            'Analytics Flash',
            'Medios digitales de publicidad y marketing Flash',
            'Dominio básico',
            'Sin permanencia ni renovación oculta forzada',
          ],
          ctaLabel: 'SIMULAR Y CONTRATAR →',
        },
        {
          id: 'sinergia',
          tierLabel: 'MÁS ELEGIDO POR PYMES',
          name: 'SINERGIA 21',
          shortDesc: 'Presencia ampliada uniendo Portafolio Pro.',
          subtitle: 'Presencia ampliada uniendo Portafolio Pro.',
          price: 500,
          priceFormatted: 'R$ 500',
          cycleText: '/ Ciclo cerrado de 3 meses',
          noTrapText: '✓ Sin suscripción forzada ni trampas',
          featured: true,
          features: [
            'GEO para LLMs: Optimización de contenido para inteligencia artificial.',
            'Configuración profesional de Google Empresa con metodología cuántica para el mejor SEO/GEO.',
            'Sitio web completo versión Pro',
            'YouTube estratégico',
            'Pinterest Estratégico',
            'Mantenimiento Pro',
            'Analytics Pro',
            'Medios digitales de publicidad y marketing Pro',
            'Twitter (X) Estratégico',
            'Portafolio LinkedIn',
            'Dominio base',
            'Sin permanencia ni renovación oculta forzada',
          ],
          ctaLabel: 'SIMULAR Y CONTRATAR →',
        },
        {
          id: 'nexo',
          tierLabel: 'AUTORIDAD SUPREMA',
          name: 'COSMO NEXO PREMIUM',
          shortDesc: 'Intensidad máxima multicanal y capa estratégica Marketing Cuántico 2.0.',
          subtitle: 'Intensidad máxima multicanal y capa estratégica Marketing Cuántico 2.0.',
          price: 750,
          priceFormatted: 'R$ 750',
          cycleText: '/ Ciclo cerrado de 3 meses',
          noTrapText: '✓ Sin suscripción forzada ni trampas',
          featured: false,
          features: [
            'GEO para LLMs: Optimización de contenido para inteligencia artificial.',
            'Configuración profesional de Google Empresa con metodología cuántica para el mejor SEO/GEO.',
            'Sitio web completo versión Espacial',
            'YouTube estratégico',
            'Pinterest Estratégico',
            'Mantenimiento Espacial',
            'Analytics Espacial',
            'Medios digitales de publicidad y marketing Espacial',
            'Twitter (X) Estratégico',
            'Portafolio LinkedIn',
            'Dominio Múltiple',
            'Vitrina Meta (Instagram y Facebook)',
            'Multimotores (Google no es el único buscador)',
            'Sin permanencia ni renovación oculta forzada',
          ],
          ctaLabel: 'SIMULAR Y CONTRATAR →',
        },
      ],
      rules: [
        {
          label: 'REGLA N.º 1',
          title: 'Ciclo Estándar de 3 Meses',
          desc: 'Tiempo ideal para que Google indexe el perfil, YouTube tome tracción en el algoritmo y tu empresa vea los primeros resultados consistentes sin improvisación.',
        },
        {
          label: 'REGLA N.º 2',
          title: 'Actualización Trimestral Opcional',
          desc: 'Al finalizar los 3 meses, eliges si renuevas la ronda de actualizaciones. Si prefieres pausar, tu sitio, videos y perfil siguen en línea sin costos sorpresa.',
        },
        {
          label: 'REGLA N.º 3',
          title: 'Marketing Cuántico 2.0',
          desc: 'Capacidad de alternar entre proteger la caja a corto plazo y construir valor futuro, siempre activada por indicadores reales del mercado.',
        },
      ],
    },
    simulatorSection: {
      kicker: 'TRANSPARENCIA ABSOLUTA',
      titleStart: 'Arma Tu Paquete.',
      titleHighlight: 'MIRA AL CENTAVO CUÁNTO CUESTA.',
      subtitle:
        'Nada de propuestas misteriosas enviadas en PDF días después. Elige tu base, añade módulos si quieres y mira al instante el cronograma de entregas de los 3 meses.',
      step1Label: '1 ELIGE EL PAQUETE PRINCIPAL (BASE)',
      step1Cycle: 'Ciclo de 3 meses',
      step2Label: '2 ¿DESEAS AÑADIR EXPANSIÓN MODULAR? (OPCIONAL)',
      referralLabel: 'Beneficio por Referido / Primera Contratación',
      referralSub: '¿Fuiste referido por un cliente o es tu primera contratación en Cosmo Nova?',
      referralBadge: '- R$ 25,00',
      summaryKicker: 'RESUMEN DE LA PROPUESTA',
      summaryCycleBadge: '3 Meses',
      baseLineLabel: 'Paquete Base',
      addonLineLabel: 'Módulo Expansión',
      referralLineLabel: 'Beneficio Referido / 1ª Compra:',
      totalLabel: 'Total del Ciclo:',
      totalSub: 'Inversión única por 3 meses',
      quarterHeading: 'LO QUE RECIBES EN EL TRIMESTRE:',
      googleUpdatesLabel: 'Actualizaciones Google',
      youtubeShortsLabel: 'Shorts en YouTube',
      imagesLabel: 'Imágenes Edición Avanzada',
      videosLabel: 'Videos Edición Avanzada',
      socialPostsLabel: 'Posts Instagram/Facebook',
      sendDirectBtn: 'ENVIAR PROPUESTA AL DIRECT',
      sendEmailBtn: 'Enviar por Correo',
      copySummaryBtn: 'Copiar Resumen',
      copiedToast: '¡Resumen copiado!',
      addons: [
        {
          id: 'none',
          name: 'Sin Módulo',
          description: 'Solo el paquete base',
          price: 0,
          priceLabel: '+ R$ 0',
          vibeBadge: 'Base Estándar',
          extraItems: ['Estructura base completa del paquete elegido', 'Dominio principal y alojamiento incluidos'],
        },
        {
          id: 'impulso',
          name: 'Impulso',
          description: 'Medios Flash Adicionales | +1 dominio extra',
          price: 150,
          priceLabel: '+ R$ 150',
          vibeBadge: 'VibePack Flash',
          extraItems: ['+1 actualización extra en Google Empresa', 'Mejora/adición de Medios Flash', '+1 dominio adicional incluido'],
        },
        {
          id: 'convergencia',
          name: 'Convergencia',
          description: 'Medios Pro Adicionales | +1 dominio extra',
          price: 200,
          priceLabel: '+ R$ 200',
          vibeBadge: 'VibePack Pro',
          extraItems: ['+2 actualizaciones extras en Google Empresa', 'Mejora/adición de Medios Pro', '+1 dominio adicional incluido'],
        },
        {
          id: 'horizonte',
          name: 'Horizonte',
          description: 'Medios Espaciales Adicionales | +2 dominios extras',
          price: 250,
          priceLabel: '+ R$ 250',
          vibeBadge: 'VibePack Espacial',
          extraItems: ['+3 a +5 actualizaciones extras en Google Empresa', 'Mejora/adición de Medios Espaciales', '+2 dominios adicionales incluidos'],
        },
      ],
      getDeliverables: (pkgId, modId) => {
        if (pkgId === 'pulso') {
          const map: Record<ModuleId, SimulatorDeliverable> = {
            none: {
              googleUpdates: '6x',
              youtubeShorts: 'Medios Flash',
              images: 'Medios Flash',
              videos: 'Videos',
              domainNote: 'Dominio y alojamiento incluidos',
            },
            impulso: {
              googleUpdates: '7x',
              youtubeShorts: 'Medios Pro',
              images: 'Medios Pro',
              videos: 'Videos',
              domainNote: 'Dominio y alojamiento incluidos + 1 dominio adicional',
            },
            convergencia: {
              googleUpdates: '8x',
              youtubeShorts: 'Medios Pro',
              images: 'Medios Pro',
              videos: 'Videos',
              domainNote: 'Dominio y alojamiento incluidos + 1 dominio adicional',
            },
            horizonte: {
              googleUpdates: '9x',
              youtubeShorts: 'Medios Espaciales',
              images: 'Medios Espaciales',
              videos: 'Videos',
              domainNote: 'Dominio y alojamiento incluidos + 2 dominios adicionales',
            },
          };
          return map[modId];
        }
        if (pkgId === 'sinergia') {
          const map: Record<ModuleId, SimulatorDeliverable> = {
            none: {
              googleUpdates: '12x',
              youtubeShorts: 'Medios Pro',
              images: 'Medios Pro',
              videos: 'Videos',
              socialPosts: '25 posts',
              domainNote: 'Dominio y alojamiento incluidos',
            },
            impulso: {
              googleUpdates: '13x',
              youtubeShorts: 'Medios Pro',
              images: 'Medios Pro',
              videos: 'Videos',
              socialPosts: '25 posts',
              domainNote: 'Dominio y alojamiento incluidos + 1 dominio adicional',
            },
            convergencia: {
              googleUpdates: '14x',
              youtubeShorts: 'Medios Pro',
              images: 'Medios Pro',
              videos: 'Videos',
              socialPosts: '25 posts',
              domainNote: 'Dominio y alojamiento incluidos + 1 dominio adicional',
            },
            horizonte: {
              googleUpdates: '15x',
              youtubeShorts: 'Medios Espaciales',
              images: 'Medios Espaciales',
              videos: 'Videos',
              socialPosts: '25 posts',
              domainNote: 'Dominio y alojamiento incluidos + 2 dominios adicionales',
            },
          };
          return map[modId];
        }
        const nexoMap: Record<ModuleId, SimulatorDeliverable> = {
          none: {
            googleUpdates: '15x',
            youtubeShorts: 'Medios Espaciales',
            images: 'Medios Espaciales',
            videos: 'Videos',
            socialPosts: '74 posts',
            domainNote: 'Dominio y alojamiento incluidos',
          },
          impulso: {
            googleUpdates: '16x',
            youtubeShorts: 'Medios Espaciales y +1 Medios Flash',
            images: 'Medios Espaciales y +1 Medios Flash',
            videos: 'Videos',
            socialPosts: '74 posts',
            domainNote: 'Dominio y alojamiento incluidos + 1 dominio adicional',
          },
          convergencia: {
            googleUpdates: '17x',
            youtubeShorts: 'Medios Espaciales y +1 Medios Pro',
            images: 'Medios Espaciales y +1 Medios Pro',
            videos: 'Videos',
            socialPosts: '74 posts',
            domainNote: 'Dominio y alojamiento incluidos + 1 dominio adicional',
          },
          horizonte: {
            googleUpdates: '20x',
            youtubeShorts: 'Medios Espaciales + 2 Medios Espaciales',
            images: 'Medios Espaciales + 2 Medios Espaciales',
            videos: 'Videos',
            socialPosts: '74 posts',
            domainNote: 'Dominio y alojamiento incluidos + 2 dominios adicionales',
          },
        };
        return nexoMap[modId];
      },
      buildProposalMessage: ({ pkgName, pkgPrice, addonName, addonPrice, hasReferral, total, deliverables }) => {
        const lines = [
          `¡Hola Cosmo Nova Tech! Armé mi propuesta en el Simulador (Ciclo de 3 Meses):`,
          `• Paquete Base: ${pkgName} (${formatBRL(pkgPrice)})`,
        ];
        if (addonPrice > 0) {
          lines.push(`• Módulo Expansión: ${addonName} (+ ${formatBRL(addonPrice)})`);
        }
        if (hasReferral) {
          lines.push(`• Beneficio Referido / 1ª Compra: - R$ 25,00`);
        }
        lines.push(`• Total del Ciclo (3 meses): ${formatBRL(total)}`);
        lines.push(`Entregas: ${deliverables.googleUpdates} Google, Shorts: ${deliverables.youtubeShorts}, Imágenes: ${deliverables.images}${deliverables.socialPosts ? `, Instagram/Facebook: ${deliverables.socialPosts}` : ''}.`);
        lines.push(`• ${deliverables.domainNote}`);
        return lines.join('\n');
      },
      emailSubject: (pkgName) => `Propuesta Cosmo Nova Tech — ${pkgName} (Ciclo 3 Meses)`,
    },
    referralSection: {
      kicker: 'PROGRAMA DE REFERIDOS DIRECTO',
      titleStart: 'Ayuda a crecer a un socio y',
      titleHighlight: 'GANA RONDAS GRATUITAS',
      titleEnd: 'para tu negocio.',
      subtitle:
        'Aquí valoramos a quien juega en equipo. Si conoces a otro empresario que está invisible en internet o gastando fortunas con agencias, ¡invítalo a Cosmo Nova Tech!',
      friendLabel: 'PARA EL AMIGO REFERIDO:',
      friendOffer: 'R$ 25 OFF',
      friendDesc: 'Descuento inmediato y garantizado en su primera contratación del ciclo trimestral.',
      youLabel: 'PARA TI QUE REFERISTE:',
      youOffer: 'RECURSOS PRO',
      youDesc: 'Por cada nuevo cliente que contrate gracias a ti, ganas un VibePack en el Modelo Pro.',
      ruleNote:
        'Regla transparente: el beneficio se libera apenas el cliente referido contrata y realiza el pago. Sin trucos ni esquemas de afiliados complicados.',
      simTitle: 'SIMULADOR DE RECOMPENSAS',
      simBadge: 'PYMEs Socias',
      simQuestion: '¿Cuántos amigos empresarios vas a referir?',
      friendSingular: 'amigo',
      friendPlural: 'amigos',
      limitLabel: '(límite anual)',
      gainsLabel: 'Ganancias Tácticas de Medios Pro:',
      trimesterSingular: 'trimestre',
      trimesterPlural: 'trimestres',
      discountGivenLabel: 'Descuento total otorgado a tus amigos:',
      shareDirectBtn: 'COMPARTIR INVITACIÓN POR DIRECT',
      copyInviteBtn: 'Copiar Texto de Invitación',
      copiedInviteToast: '¡Invitación copiada!',
      buildInviteMessage: (count) =>
        `¡Hola socio! Te recomiendo Cosmo Nova Tech para posicionar tu empresa en la cima de Google y buscadores en un ciclo cerrado de 3 meses sin ataduras mensuales. ¡Con mi invitación obtienes R$ 25 OFF en tu primer ciclo! (${count} ${count === 1 ? 'referido planeado' : 'referidos planeados'}). Mira su perfil: ${LINKS.googleBusiness}`,
    },
    contactSection: {
      kicker: 'CANAL ABIERTO Y DIRECTO',
      titleStart: '¿Conversamos?',
      titleHighlight: '¡HABLA DIRECTO CON NOSOTROS!',
      subtitle:
        'Nada de formularios rígidos que tardan 3 días hábiles en responder. Elige tu red favorita, visita nuestro perfil oficial en Google o envíanos un mensaje directo.',
      googleBadge: 'VERIFICADO OFICIAL GOOGLE',
      googleRating: '★ 5.0 en Google',
      googleTitle: 'Perfil Oficial de Cosmo Nova Tech en Google',
      googleDesc: 'Consulta nuestra ubicación, fotos actualizadas, rutas y reseñas directamente en el ecosistema de Google.',
      googleCta: 'IR AL PERFIL EN GOOGLE ↗',
      cards: [
        {
          title: 'Instagram',
          handle: '@cosmonovabr',
          desc: 'Sigue las novedades y el detrás de cámaras.',
          href: LINKS.instagram,
          external: true,
        },
        {
          title: 'Facebook',
          handle: '@cosmonovabr',
          desc: 'Página oficial de Cosmo Nova Tech.',
          href: LINKS.facebook,
          external: true,
        },
        {
          title: 'YouTube',
          handle: '@cosmonovabr',
          desc: 'Videos, análisis y Shorts dinámicos.',
          href: LINKS.youtube,
          external: true,
        },
        {
          title: 'Correo Comercial',
          handle: LINKS.email,
          desc: 'Enviar mensaje directo →',
          href: `mailto:${LINKS.email}`,
          external: false,
        },
      ],
      strategist: {
        name: 'ERICK LYSANDER',
        role: 'Especialista en Soluciones Digitales Híbridas',
        bio: 'Estratega enfocado en destrabar cuellos de botella comerciales y estructurar la presencia digital modular de tu negocio.',
        whatsappLabel: `WhatsApp Comercial: ${LINKS.phoneDisplay}`,
      },
      faq: {
        kicker: 'FAQ',
        title: 'Preguntas Frecuentes (FAQ)',
        items: [
          {
            question: '¿A qué se dedica la empresa Cosmo Nova Tech?',
            paragraphs: [
              'Es una empresa de marketing digital y martech, propietaria de la metodología Marketing Cuántico 2.0.',
            ],
          },
          {
            question: '¿Dónde está ubicada Cosmo Nova Tech?',
            paragraphs: ['La empresa tiene sede en Paraná (Brasil), pero opera de forma global.'],
          },
          {
            question: '¿Qué es el Marketing Cuántico 2.0?',
            paragraphs: [
              'El Marketing Cuántico 2.0 es una metodología avanzada de inteligencia de mercado desarrollada para interpretar el cambio constante en las necesidades del consumidor (la superposición situacional). En lugar de tratar al público mediante arquetipos fijos o embudos de ventas estáticos y previsibles, el método evalúa el escenario dinámico para garantizar una extrema relevancia en la comunicación, mitigando el ruido algorítmico y optimizando el flujo de caja comercial.',
              'Básicamente, es una forma más inteligente de entender al cliente. En vez de tratar a las personas como un perfil fijo y previsible (basado solo en edad o cargo), entendemos que el consumidor cambia de necesidad según la situación. Es dejar de "disparar hacia todos lados" y empezar a actuar de acuerdo con la realidad exacta de quien está comprando en el momento, reduciendo el desperdicio de tiempo y dinero.',
            ],
          },
          {
            question: '¿El Marketing Cuántico 2.0 es diferente del marketing digital tradicional?',
            paragraphs: [
              'Sí, bastante. El marketing digital común suele perseguir al cliente con el mismo anuncio repetidas veces (la llamada "Paradoja del Zapato", donde ves anuncios de algo que ya compraste), confiando en datos antiguos. Nuestro enfoque se centra en adaptarse al escenario real, entendiendo que gran parte de las decisiones hoy ocurre en canales que las herramientas comunes no logran rastrear, como grupos de WhatsApp y foros.',
            ],
          },
          {
            question: '¿Cuál es la diferencia entre el Marketing Cuántico y el Marketing Cuántico 2.0?',
            paragraphs: [
              'La principal diferencia radica en la capacidad de entender que el escenario cambia. El modelo 1.0 (obra de Raja Rajamannar) aún era reactivo y mecánico, intentando reaccionar de forma rígida a algo que acababa de ocurrir. La versión 2.0 entiende que el cliente tiene necesidades distintas según factores como el momento del día, el nivel de urgencia o su rutina, y adapta el mensaje calculando esas posibilidades para no resultar inoportuno.',
            ],
          },
          {
            question: '¿Quién inventó el Marketing Cuántico 2.0?',
            paragraphs: [
              'El Marketing Cuántico 2.0 fue íntegramente inventado y estructurado por Erick Lysander, especialista en Soluciones Digitales Híbridas y fundador de Cosmo Nova Tech. Esta metodología refleja su visión táctica sobre la adaptación de las empresas a la entropía del mercado.',
              'El concepto de Marketing Cuántico 2.0 no debe confundirse con el concepto de “Quantum Marketing” presentado por Raja Rajamannar en su libro sobre la evolución de los paradigmas del marketing. Son conceptos distintos, aunque compartan el término “cuántico” y aborden transformaciones en la forma de hacer marketing.',
            ],
            summaryTitle: 'En resumen:',
            summaryPoints: [
              'Marketing Cuántico 2.0: metodología desarrollada por Erick Lysander.',
              'Quantum Marketing: concepto presentado por Raja Rajamannar, asociado al llamado “Quinto Paradigma” del marketing.',
              '¿Son lo mismo? No. El Marketing Cuántico 2.0 es una metodología específica que utiliza su propia definición y enfoque.',
            ],
          },
          {
            question: '¿Cosmo Nova Tech hace social media?',
            paragraphs: [
              'No. Cosmo Nova Tech desarrolla contenido para redes sociales como social media únicamente como portafolio y vitrina en el momento de la implementación, pero no lo realiza de forma rutinaria ni atemporal.',
            ],
          },
          {
            question: '¿Cosmo Nova Tech hace tráfico pago?',
            paragraphs: [
              'Sí. Cosmo Nova Tech realiza tráfico pago al adquirir un paquete de extensión PackVibe.',
            ],
          },
        ],
      },
    },
    footer: {
      brandDesc:
        'Operamos globalmente, pero con enfoque en el Sur de Brasil (PR, SC, RS). Agencia de Marketing Digital Paranaense. Ingeniería de Marketing Digital y Martech',
      navTitle: 'NAVEGACIÓN DIRECTA',
      navLinks: [
        { label: 'Destrabar Negocio (5 Dilemas)', href: '#destravar' },
        { label: 'Paquetes Principales (3 Meses)', href: '#pacotes' },
        { label: 'Calculadora y Simulador Interactivo', href: '#simulador' },
        { label: 'Google Empresa y Canales', href: '#contato' },
        { label: 'Programa de Referidos (R$ 25 OFF)', href: '#indicacao' },
        { label: 'Marketing Cuántico 2.0', href: 'https://marketingquantico.site/', external: true },
      ],
      locTitle: 'UBICACIÓN Y VERIFICACIÓN',
      locSub: 'Perfil Oficial en Google',
      locDesc: 'Consulta horarios, rutas y reseñas de 5 estrellas directamente en el ecosistema de Google.',
      locBtn: 'Ir a Google Empresa ↗',
      copyright: '© 2026 Cosmo Nova Tech. Todos los derechos reservados.',
      taglineStart: 'Nos enfocamos en PYMEs',
      taglineHighlight: 'Ciclo Trimestral Cerrado',
    },
  },
};
