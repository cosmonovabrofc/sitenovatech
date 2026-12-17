(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={googleBusiness:`https://share.google/7Kw6Mm1pF5C2UjzH3`,whatsapp:`https://wa.me/5543996903923`,instagram:`https://www.instagram.com/cosmonovabr`,facebook:`https://www.facebook.com/cosmonovabr`,youtube:`https://www.youtube.com/@cosmonovabr`,email:`cosmonovabr@gmail.com`,phoneDisplay:`(43) 9 9690-3923`},t={brandLogo:`
    <img
      src="/assets/logo_cosmonova.png"
      alt="Cosmo Nova Tech"
      referrerpolicy="no-referrer"
      class="w-11 h-11 object-contain shrink-0"
    />
  `,erickAvatar:`
    <img
      src="/assets/erick_lysander.jpg"
      alt="Erick Lysander"
      referrerpolicy="no-referrer"
      class="w-24 sm:w-28 aspect-[3/4] object-cover object-top rounded-xl border border-amber-500/40 shrink-0"
    />
  `,sun:`<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,moon:`<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,sparkle:`<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"/></svg>`,checkCircle:`<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,check:`<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,globe:`<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,film:`<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M17 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/></svg>`,key:`<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/></svg>`,compass:`<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,trending:`<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,shield:`<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>`,lock:`<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,megaphone:`<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>`,quote:`<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 11H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H6a4 4 0 0 0-4 4v6a4 4 0 0 0 4 4h4a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1zm11 0h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1h-3a4 4 0 0 0-4 4v6a4 4 0 0 0 4 4h4a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z"/></svg>`,mapPin:`<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,youtube:`<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3v6Z"/></svg>`,atom:`<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"/></svg>`,shieldCheck:`<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,instagram:`<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`,facebook:`<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,mail:`<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,copy:`<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,messageCircle:`<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>`,externalLink:`<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>`,googleG:`<svg class="w-6 h-6 shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>`,menu:`<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,close:`<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,star:`<svg class="w-3.5 h-3.5 fill-amber-400 text-amber-400 inline-block" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,chevronDown:`<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`};function n(e){return`R$ ${e.toFixed(2).replace(`.`,`,`)}`}var r={pt:{htmlLang:`pt-BR`,pageTitle:`Cosmo Nova Tech — Presença Digital Inteligente & Tração Comercial`,nav:{unlock:`Destravar Negócio`,packages:`Pacotes Principais`,simulator:`Simulador`,contact:`Falar Conosco`,googleProfile:`Perfil no Google ↗`,simulateBtn:`SIMULAR MEU PLANO`,toggleThemeLabel:`Alternar tema claro/escuro`},hero:{kicker:`PRESENÇA DIGITAL INTELIGENTE & TRAÇÃO COMERCIAL PARA PMES`,headlineStart:`Chega de papo furado.`,headlineMain:`SUA EMPRESA`,headlineHighlight:`NO TOPO COM SOBERANIA.`,subtitle:`Sem mensalidades eternas de ferramentas que você mal usa. Entregamos estrutura modular fechada no Marketing Quântico 2.0 de 3 meses: Google Empresas e LLMs dominante, mídia com Edição Avançada e domínio próprio incluso, além de outros inúmeros benefícios que você usa de verdade.`,pills:[`Ciclo fechado de 3 meses`,`Domínio registrado incluso`,`Mídias com Edição Avançada`,`Zero dependência de terceiros`]},dilemmasSection:{kicker:`SINTONIZAÇÃO IMEDIATA DE CONTEXTO`,title:`Qual é a principal trava do seu negócio hoje?`,helper:`Clique no seu maior desafio agora. A gente te dá o diagnóstico preto no branco e o remédio exato.`,diagnosisTitle:`Diagnóstico Preto no Branco`,actionKicker:`O QUE FAREMOS NA PRÁTICA:`,recKicker:`RECOMENDAÇÃO COSMO NOVA`,configureBtn:`Configurar Esse Pacote →`,viewAllBtn:`Ver Todos os Pacotes`,items:[{id:`alinhamento`,icon:`compass`,label:`Alinhar equipe e propósito inegociável`,diagnosis:`"Quando a comunicação externa da empresa é confusa, o time interno também perde o norte. Posicionamento sólido começa por uma vitrine digital padronizada que todo colaborador tem orgulho de mostrar."`,action:`Padronização visual completa do Google Empresa e LLMs, YouTube institucional com vídeo manifesto e inclusão em motores de portfólio.`,recommendedPkgId:`sinergia`,recommendedPkgName:`Sinergia 21`,recommendedDesc:`Por R$ 500 no ciclo de 3 meses, você garante uma visibilidade Pro no Google, LLMs e motores de portfólio.`,tierDots:2},{id:`custos`,icon:`trending`,label:`Cortar custos, destravar gargalos e faturar rápido`,diagnosis:`"Chega de queimar dinheiro com promessas mirabolantes e posts fofos que não trazem ninguém pro caixa. O que você precisa é ser encontrado na hora exata por quem já está com a carteira na mão procurando o seu serviço."`,action:`Foco cirúrgico em quem já quer comprar ou adquirir um serviço: Google Empresa otimizado no topo da sua região, indexação técnica impecável no modelo Quântico e vídeos rápidos no YouTube mostrando sua solução em ação.`,recommendedPkgId:`pulso`,recommendedPkgName:`Pulso de Partida`,recommendedDesc:`Por apenas R$ 300 pelo ciclo completo de 3 meses, você tem domínio de base mais elevado e entrega Flash no Google e LLMs.`,tierDots:1},{id:`crise`,icon:`shield`,label:`Frieza na crise e visão estratégica no crescimento`,diagnosis:`"Na turbulência, quem corta visibilidade desaparece da mente do mercado. Mas crescer sem previsibilidade de caixa é suicídio. Você precisa de tração contínua com custo fixo e previsível."`,action:`Estrutura trimestral blindada contra surpresas: presença multicanal contínua no Google, YouTube, LLMs e plataformas de portfólio com acompanhamento de métricas operacionais reais no modelo Pro.`,recommendedPkgId:`sinergia`,recommendedPkgName:`Sinergia 21`,recommendedDesc:`Sinergia 21 entrega 3 meses de ritmo comercial previsível por R$ 500 únicos: Vitrine e gerenciamento Pro.`,tierDots:2},{id:`soberania`,icon:`lock`,label:`Eliminar reféns de softwares caros e assumir controle dos dados`,diagnosis:`"Agências tradicionais prendem seu site, domínio e contas em contratos reféns. Quando você cancela, perde tudo. Soberania digital é ter a chave do seu próprio patrimônio no seu nome."`,action:`Registro de domínio próprio diretamente em sua titularidade, canais configurados no seu e-mail corporativo e entrega modular fechada sem amarração de mensalidade.`,recommendedPkgId:`pulso`,recommendedPkgName:`Pulso de Partida`,recommendedDesc:`Comece com autonomia total no Pulso de Partida (R$ 300): domínio próprio incluso no seu nome, zero fidelidade e estrutura 100% sua após os 3 meses.`,tierDots:1},{id:`invisibilidade`,icon:`megaphone`,label:`Destruir a invisibilidade de mercado e destacar a marca`,diagnosis:`"Ser o melhor da sua cidade não paga boleto se ninguém sabe que você existe. Quando um concorrente inferior aparece primeiro com visual profissional, ele leva o cliente que era seu."`,action:`Ofensiva multicanal de autoridade suprema: Google Empresa e GEO em LLMs no modelo Espacial e Criação de Mídia Avançada com metodologia quântica no modelo Espacial.`,recommendedPkgId:`nexo`,recommendedPkgName:`Cosmo Nexo Premium`,recommendedDesc:`Cosmo Nexo Premium (R$ 750/ciclo) você ganha mídia avançada espacial no modelo quântico, domínios extras e vínculo em multi motores de busca.`,tierDots:3}]},presenceSection:{kicker:`ENGENHARIA DE PRESENÇA SEM ENROLAÇÃO`,titleStart:`Como Colocamos a Sua Empresa`,titleHighlight:`NO MAPA DA SUA REGIÃO`,subtitle:`Esqueça as teorias mirabolantes de agências convencionais. Nós focamos nas pontas operacionais que trazem faturamento real e constroem autoridade contínua.`,pillars:[{icon:`mapPin`,title:`Google Empresa Ativo`,description:`Atualizações semanais consistentes no seu perfil do Google. Quem pesquisa pelo seu serviço na sua região te encontra primeiro, com fotos, novidades e reputação impecável.`},{icon:`youtube`,title:`Plataformas de Portfólio como Pilar`,description:`O YouTube é o segundo maior buscador do planeta. Criamos seu vídeo institucional de apresentação e alimentamos o canal com Shorts dinâmicos que ranqueiam no Google, além de outras plataformas de portfólio que fazem com que você tenha maior credibilidade no mercado.`},{icon:`atom`,title:`Marketing Quântico 2.0`,description:`Um modelo de adaptação e efetividade para o mercado atual. Deixe de insistir em abordagens invasivas e passe a alinhar suas ações à realidade de cada momento.`},{icon:`shieldCheck`,title:`Soberania dos Dados`,description:`Domínio registrado em seu nome e canais no seu e-mail. Você não fica amarrado a contratos reféns. Sua empresa é dona da própria infraestrutura.`}],browserUrl:`painel_presenca_integrada.cosmonova.tech`,tabs:[{id:`quantum`,tabLabel:`Marketing Quântico 2.0`,kicker:`Metodologia Proprietária Cosmo Nova`,kickerColor:`amber`,title:`MARKETING QUÂNTICO 2.0`,metaText:`Adaptação Contínua • Alta Precisão`,showStars:!0,description:`A estabilidade de um negócio não vem de ficar parado. O equilíbrio real é mantido pela capacidade de avançar constantemente enquanto se faz a leitura do terreno e pequenas correções de rota em tempo real.`,ctaLabel:`Simular Meu Plano →`,ctaHref:`#simulador`,ctaExternal:!1,ctaScrollTo:`#simulador`,subUrl:`marketing_quantico_2.0.cosmonova.tech`,cards:[{title:`Visão Dinâmica`,text:`Compreensão de que resultados dependem da constante mudança de variáveis no cenário atual.`},{title:`Metodologia Quântica`,text:`Interações estratégicas testadas e moldadas a partir do comportamento real.`},{title:`Zero-Party Data`,text:`Dados fornecidos voluntariamente e sinais puros de intenção e alinhamento com o momento do cliente, alta precisão e adaptação contínua.`}]},{id:`google`,tabLabel:`Perfil no Google`,kicker:`Perfil Verificado no Google Empresa`,kickerColor:`emerald`,title:`SUA EMPRESA NO GOOGLE MAPS E BUSCA`,metaText:`5.0 (Avaliações reais de clientes)`,showStars:!0,description:`Endereço cadastrado, horário de atendimento atualizado, catálogo de serviços e publicações semanais com novidades e fotos de alta resolução.`,ctaLabel:`Acessar Perfil Real ↗`,ctaHref:e.googleBusiness,ctaExternal:!0,subUrl:`share.google/7Kw6Mm1pF5C2UjzH3`,cards:[{title:`Rotas & Ligações`,text:`Botão direto para o cliente ligar ou traçar rota pelo Waze e Google Maps em um clique.`},{title:`Atualizações Semanais`,text:`Postagens regulares mostrando produtos, bastidores e ofertas da sua PME.`},{title:`Indexação Imediata`,text:`Sua empresa aparece tanto no computador quanto no celular de quem pesquisa por perto.`}]},{id:`youtube`,tabLabel:`Canal YouTube`,kicker:`Canal Estruturado & Indexado no YouTube`,kickerColor:`red`,title:`SEU CANAL COM SHORTS E VÍDEO INSTITUCIONAL`,metaText:`SEO em Vídeo • Alta Retenção Visual`,showStars:!0,description:`Hoje em dia, quando alguém faz uma busca no Google ou em uma inteligência artificial, vídeos do YouTube são mostrados como garantia de credibilidade. Ter seu portfólio e vitrine usando a metodologia quântica não é mais um luxo, mas sim uma necessidade.`,ctaLabel:`Ver Canal Oficial ↗`,ctaHref:e.youtube,ctaExternal:!0,subUrl:`youtube.com/@cosmonovabr`,cards:[{title:`Vídeo Institucional`,text:`Apresentação completa dos seus diferenciais, estrutura e oferta principal para converter visitantes.`},{title:`Shorts Estratégico`,text:`Com o estouro e enxurrada de vídeos curtos na internet, muitos buscam ter visibilidade através dos Shorts.`},{title:`Ranqueamento Duplo`,text:`Vídeos indexados tanto no YouTube quanto na primeira página do buscador Google.`}]},{id:`vitrine`,tabLabel:`Vitrine Digital`,kicker:`Feed Padronizado & Calendário Programado`,kickerColor:`rose`,title:`VITRINE COMERCIAL ATIVA EM PLATAFORMAS ESPECIALIZADAS`,metaText:`Edição Avançada • Identidade Consistente`,showStars:!0,description:`Configuração visual de perfil, destaques comerciais e publicações programadas durante os 3 meses sem você precisar parar a operação todo dia para postar.`,ctaLabel:`Ver Perfil Oficial ↗`,ctaHref:e.instagram,ctaExternal:!0,subUrl:`instagram.com/cosmonovabr`,cards:[{title:`Identidade de Marca Grande`,text:`Design consistente, tipografia profissional e zero artes genéricas de celular.`},{title:`Calendário Trimestral`,text:`Publicações alinhadas às datas comerciais e ofertas prioritárias da sua empresa.`},{title:`Conversão para Direct`,text:`Chamadas claras conduzindo o interessado diretamente para seu WhatsApp ou perfil.`}]}]},packagesSection:{kicker:`ARQUITETURA MODULAR FECHADA`,titleStart:`Pacotes Claros.`,titleHighlight:`PREÇO JUSTO. CICLO DE 3 MESES.`,subtitle:`Aqui não tem letrinha miúda nem surpresinha na fatura. Você contrata a solução para um ciclo fechado de 3 meses com implantação, entrega de mídias com Edição Avançada e domínio incluso.`,tabBase:`3 Pacotes Principais (Base)`,tabVibePacks:`Packs Vibe`,includedHeading:`O QUE ESTÁ INCLUSO:`,vibePacksTitle:`Expansões Modulares & Packs Vibe`,vibePacksSubtitle:`Adicione potência extra de mídia, atualizações no Google Empresa e domínios adicionais ao seu ciclo trimestral.`,vibePackSelectBtn:`ADICIONAR NO SIMULADOR →`,packages:[{id:`pulso`,tierLabel:`ENTRADA ESTRATÉGICA`,name:`PULSO DE PARTIDA`,shortDesc:`Presença digital essencial com foco em SEO e GEO Flash.`,subtitle:`Presença digital essencial com foco em SEO e GEO Flash.`,price:300,priceFormatted:`R$ 300`,cycleText:`/ Ciclo fechado de 3 meses`,noTrapText:`✓ Sem assinatura forçada nem pegadinha`,featured:!1,features:[`Geo para LLMs: Aprimoramento de conteúdo para inteligência artificial.`,`Configuração profissional do Google Empresa utilizando a metodologia quântica para determinar o melhor SEO/GEO.`,`Website completo versão Flash`,`YouTube estratégico`,`Pinterest Estratégico`,`Manutenção Flash`,`Analytics Flash`,`Mídia digital de publicidade e marketing Flash`,`Domínio básico`,`Sem fidelidade ou renovação oculta forçada`],ctaLabel:`SIMULAR E CONTRATAR →`},{id:`sinergia`,tierLabel:`MAIS ESCOLHIDO POR PMES`,name:`SINERGIA 21`,shortDesc:`Presença ampliada unindo Portfólio Pro.`,subtitle:`Presença ampliada unindo Portfólio Pro.`,price:500,priceFormatted:`R$ 500`,cycleText:`/ Ciclo fechado de 3 meses`,noTrapText:`✓ Sem assinatura forçada nem pegadinha`,featured:!0,features:[`Geo para LLMs: Aprimoramento de conteúdo para inteligência artificial.`,`Configuração profissional do Google Empresa utilizando a metodologia quântica para determinar o melhor SEO/GEO.`,`Website completo versão Pro`,`YouTube estratégico`,`Pinterest Estratégico`,`Manutenção Pro`,`Analytics Pro`,`Mídia digital de publicidade e marketing Pro.`,`Twitter (X) Estratégico`,`Portfólio LinkedIn`,`Domínio de base`,`Sem fidelidade ou renovação oculta forçada`],ctaLabel:`SIMULAR E CONTRATAR →`},{id:`nexo`,tierLabel:`AUTORIDADE SUPREMA`,name:`COSMO NEXO PREMIUM`,shortDesc:`Intensidade máxima multicanal e camada estratégica Marketing Quântico 2.0.`,subtitle:`Intensidade máxima multicanal e camada estratégica Marketing Quântico 2.0.`,price:750,priceFormatted:`R$ 750`,cycleText:`/ Ciclo fechado de 3 meses`,noTrapText:`✓ Sem assinatura forçada nem pegadinha`,featured:!1,features:[`Geo para LLMs: Aprimoramento de conteúdo para inteligência artificial.`,`Configuração profissional do Google Empresa utilizando a metodologia quântica para determinar o melhor SEO/GEO.`,`Website completo versão Espacial`,`YouTube estratégico`,`Pinterest Estratégico`,`Manutenção Espacial`,`Analytics Espacial`,`Mídia digital de publicidade e marketing Espacial`,`Twitter (X) Estratégico`,`Portfólio LinkedIn`,`Domínio Múltiplo`,`Vitrine Meta (Instagram e Facebook)`,`Multi Motores (Google não é o único motor)`,`Sem fidelidade ou renovação oculta forçada`],ctaLabel:`SIMULAR E CONTRATAR →`}],rules:[{label:`REGRA Nº 1`,title:`Ciclo Padrão de 3 Meses`,desc:`Tempo perfeito para o Google indexar o perfil, o YouTube engatar no algoritmo e sua empresa ver os primeiros resultados consistentes sem pressa descuidada.`},{label:`REGRA Nº 2`,title:`Atualização Trimestral Opcional`,desc:`Ao final dos 3 meses, você escolhe se renova a rodada de atualizações. Se preferir pausar, seu site, vídeos e perfil continuam no ar sem custo surpresa.`},{label:`REGRA Nº 3`,title:`Marketing Quântico 2.0`,desc:`Capacidade de alternar entre proteger o caixa no curto prazo e construir valor futuro, sempre ativada por indicadores reais do mercado.`}]},simulatorSection:{kicker:`TRANSPARÊNCIA ABSOLUTA`,titleStart:`Monte o Seu Pacote.`,titleHighlight:`VEJA NO CENTAVO QUANTO CUSTA.`,subtitle:`Nada de propostas misteriosas enviadas por PDF dias depois. Escolha sua base, adicione módulos se quiser e veja na hora o cronograma de entregas dos 3 meses.`,step1Label:`1 ESCOLHA O PACOTE PRINCIPAL (BASE)`,step1Cycle:`Ciclo de 3 meses`,step2Label:`2 DESEJA ADICIONAR EXPANSÃO MODULAR? (OPCIONAL)`,referralLabel:`Benefício de Indicação / Primeira Contratação`,referralSub:`Foi indicado por um cliente ou é sua primeira contratação na Cosmo Nova?`,referralBadge:`- R$ 25,00`,summaryKicker:`RESUMO DA PROPOSTA`,summaryCycleBadge:`3 Meses`,baseLineLabel:`Pacote Base`,addonLineLabel:`Módulo Expansão`,referralLineLabel:`Benefício Indicação / 1ª Compra:`,totalLabel:`Total do Ciclo:`,totalSub:`Investimento único para 3 meses`,quarterHeading:`O QUE VOCÊ RECEBE NO TRIMESTRE:`,googleUpdatesLabel:`Atualizações Google`,youtubeShortsLabel:`Shorts no YouTube`,imagesLabel:`Imagens Edição Avançada`,videosLabel:`Vídeos Edição Avançada`,socialPostsLabel:`Posts Instagram/Facebook`,sendDirectBtn:`ENVIAR PROPOSTA PARA O DIRECT`,sendEmailBtn:`Enviar por E-mail`,copySummaryBtn:`Copiar Resumo`,copiedToast:`Resumo copiado!`,addons:[{id:`none`,name:`Sem Módulo`,description:`Apenas o pacote base`,price:0,priceLabel:`+ R$ 0`,vibeBadge:`Base Padrão`,extraItems:[`Estrutura base completa do pacote selecionado`,`Domínio principal e hospedagem inclusos`]},{id:`impulso`,name:`Impulso`,description:`Mídia Flash Adicional | +1 domínio extra`,price:150,priceLabel:`+ R$ 150`,vibeBadge:`VibePack Flash`,extraItems:[`+1 atualização extra no Google Empresa`,`Upgrade/adição de Mídia Flash`,`+1 domínio adicional incluso`]},{id:`convergencia`,name:`Convergência`,description:`Mídia Pro Adicional | +1 domínio extra`,price:200,priceLabel:`+ R$ 200`,vibeBadge:`VibePack Pro`,extraItems:[`+2 atualizações extras no Google Empresa`,`Upgrade/adição de Mídia Pro`,`+1 domínio adicional incluso`]},{id:`horizonte`,name:`Horizonte`,description:`Mídia Espacial Adicional | +2 domínios extras`,price:250,priceLabel:`+ R$ 250`,vibeBadge:`VibePack Espacial`,extraItems:[`+3 a +5 atualizações extras no Google Empresa`,`Upgrade/adição de Mídia Espacial`,`+2 domínios adicionais inclusos`]}],getDeliverables:(e,t)=>e===`pulso`?{none:{googleUpdates:`6x`,youtubeShorts:`Mídia Flash`,images:`Mídia Flash`,videos:`Vídeos`,domainNote:`Domínio e hospedagem inclusos`},impulso:{googleUpdates:`7x`,youtubeShorts:`Mídia Pro`,images:`Mídia Pro`,videos:`Vídeos`,domainNote:`Domínio e hospedagem inclusos + 1 domínio adicional`},convergencia:{googleUpdates:`8x`,youtubeShorts:`Mídia Pro`,images:`Mídia Pro`,videos:`Vídeos`,domainNote:`Domínio e hospedagem inclusos + 1 domínio adicional`},horizonte:{googleUpdates:`9x`,youtubeShorts:`Mídia Espacial`,images:`Mídia Espacial`,videos:`Vídeos`,domainNote:`Domínio e hospedagem inclusos + 2 domínios adicionais`}}[t]:e===`sinergia`?{none:{googleUpdates:`12x`,youtubeShorts:`Mídia Pro`,images:`Mídia Pro`,videos:`Vídeos`,socialPosts:`25 posts`,domainNote:`Domínio e hospedagem inclusos`},impulso:{googleUpdates:`13x`,youtubeShorts:`Mídia Pro`,images:`Mídia Pro`,videos:`Vídeos`,socialPosts:`25 posts`,domainNote:`Domínio e hospedagem inclusos + 1 domínio adicional`},convergencia:{googleUpdates:`14x`,youtubeShorts:`Mídia Pro`,images:`Mídia Pro`,videos:`Vídeos`,socialPosts:`25 posts`,domainNote:`Domínio e hospedagem inclusos + 1 domínio adicional`},horizonte:{googleUpdates:`15x`,youtubeShorts:`Mídia Espacial`,images:`Mídia Espacial`,videos:`Vídeos`,socialPosts:`25 posts`,domainNote:`Domínio e hospedagem inclusos + 2 domínios adicionais`}}[t]:{none:{googleUpdates:`15x`,youtubeShorts:`Mídia Espacial`,images:`Mídia Espacial`,videos:`Vídeos`,socialPosts:`74 posts`,domainNote:`Domínio e hospedagem inclusos`},impulso:{googleUpdates:`16x`,youtubeShorts:`Mídia Espacial e +1 Mídia Flash`,images:`Mídia Espacial e +1 Mídia Flash`,videos:`Vídeos`,socialPosts:`74 posts`,domainNote:`Domínio e hospedagem inclusos + 1 domínio adicional`},convergencia:{googleUpdates:`17x`,youtubeShorts:`Mídia Espacial e +1 Mídia Pro`,images:`Mídia Espacial e +1 Mídia Pro`,videos:`Vídeos`,socialPosts:`74 posts`,domainNote:`Domínio e hospedagem inclusos + 1 domínio adicional`},horizonte:{googleUpdates:`20x`,youtubeShorts:`Mídia Espacial + 2 Mídias Espaciais`,images:`Mídia Espacial + 2 Mídias Espaciais`,videos:`Vídeos`,socialPosts:`74 posts`,domainNote:`Domínio e hospedagem inclusos + 2 domínios adicionais`}}[t],buildProposalMessage:({pkgName:e,pkgPrice:t,addonName:r,addonPrice:i,hasReferral:a,total:o,deliverables:s})=>{let c=[`Olá Cosmo Nova Tech! Montei minha proposta no Simulador (Ciclo de 3 Meses):`,`• Pacote Base: ${e} (${n(t)})`];return i>0&&c.push(`• Módulo Expansão: ${r} (+ ${n(i)})`),a&&c.push(`• Benefício Indicação / 1ª Compra: - R$ 25,00`),c.push(`• Total do Ciclo (3 meses): ${n(o)}`),c.push(`Entregas: ${s.googleUpdates} Google, Shorts: ${s.youtubeShorts}, Imagens: ${s.images}${s.socialPosts?`, Instagram/Facebook: ${s.socialPosts}`:``}.`),c.push(`• ${s.domainNote}`),c.join(`
`)},emailSubject:e=>`Proposta Cosmo Nova Tech — ${e} (Ciclo 3 Meses)`},referralSection:{kicker:`PROGRAMA DE INDICAÇÃO DIRETA`,titleStart:`Ajude um parceiro a crescer e`,titleHighlight:`GANHE RODADAS GRATUITAS`,titleEnd:`para o seu negócio.`,subtitle:`Aqui a gente valoriza quem joga junto. Se você conhece outro empresário que está invisível na internet ou gastando rios de dinheiro à toa com agência, convide ele pra Cosmo Nova Tech!`,friendLabel:`PARA O AMIGO INDICADO:`,friendOffer:`R$ 25 OFF`,friendDesc:`Desconto imediato e garantido na primeira contratação do ciclo trimestral dele.`,youLabel:`PARA VOCÊ QUE INDICOU:`,youOffer:`RECURSOS PRO`,youDesc:`A cada novo cliente pagante que você indica, você ganha um VibePack no Modelo Pro.`,ruleNote:`Regra transparente: o benefício é liberado assim que o cliente indicado contrata e efetua o pagamento. Sem pegadinhas nem esquema de afiliados complicados.`,simTitle:`SIMULADOR DE RECOMPENSAS`,simBadge:`PMEs Parceiras`,simQuestion:`Quantos amigos empresários você vai indicar?`,friendSingular:`amigo`,friendPlural:`amigos`,limitLabel:`(limite anual)`,gainsLabel:`Ganhos Táticos de Mídia Pro:`,trimesterSingular:`trimestre`,trimesterPlural:`trimestres`,discountGivenLabel:`Desconto total dado aos amigos:`,shareDirectBtn:`COMPARTILHAR CONVITE NO DIRECT`,copyInviteBtn:`Copiar Texto de Indicação`,copiedInviteToast:`Convite copiado!`,buildInviteMessage:t=>`Fala parceiro! Recomendo a Cosmo Nova Tech para colocar sua empresa no topo do Google e das buscas em ciclo fechado de 3 meses sem mensalidade refém. Com minha indicação você ganha R$ 25 OFF na primeira contratação! (${t} ${t===1?`indicação planejada`:`indicações planejadas`}). Confira: ${e.googleBusiness}`},contactSection:{kicker:`CANAL ABERTO & DIRETO`,titleStart:`Bora Conversar?`,titleHighlight:`FALA DIRETO COM A GENTE!`,subtitle:`Nada de formulários engessados que demoram 3 dias úteis para responder. Escolha a sua rede favorita, acesse nosso perfil oficial no Google ou mande uma mensagem direta no Direct.`,googleBadge:`VERIFICADO OFICIAL GOOGLE`,googleRating:`★ 5.0 no Google`,googleTitle:`Perfil Oficial da Cosmo Nova Tech no Google`,googleDesc:`Veja nossa localização, fotos atualizadas, rotas e avaliações diretamente no ecossistema Google.`,googleCta:`ACESSAR PERFIL NO GOOGLE ↗`,cards:[{title:`Instagram`,handle:`@cosmonovabr`,desc:`Acompanhe as novidades e bastidores.`,href:e.instagram,external:!0},{title:`Facebook`,handle:`@cosmonovabr`,desc:`Página oficial da Cosmo Nova Tech.`,href:e.facebook,external:!0},{title:`YouTube`,handle:`@cosmonovabr`,desc:`Vídeos, análises e Shorts dinâmicos.`,href:e.youtube,external:!0},{title:`E-mail Comercial`,handle:e.email,desc:`Enviar mensagem direta →`,href:`mailto:${e.email}`,external:!1}],strategist:{name:`ERICK LYSANDER`,role:`Especialista em Soluções Digitais Híbridas`,bio:`Estrategista focado em destravar os gargalos comerciais e estruturar a presença digital modular do seu negócio.`,whatsappLabel:`WhatsApp Comercial: ${e.phoneDisplay}`},faq:{kicker:`FAQ`,title:`Perguntas Frequentes (FAQ)`,items:[{question:`Do que é a empresa Cosmo Nova Tech?`,paragraphs:[`Uma empresa de marketing digital e martech, proprietária da metodologia Marketing Quântico 2.0.`]},{question:`Onde fica a Cosmo Nova Tech?`,paragraphs:[`A empresa tem sede no Paraná mas atua globalmente.`]},{question:`O que é Marketing Quântico 2.0?`,paragraphs:[`O Marketing Quântico 2.0 é uma metodologia avançada de inteligência de mercado desenvolvida para interpretar a mudança constante nas necessidades do consumidor (a superposição situacional). Ao invés de tratar o público por meio de arquétipos fixos ou funis de vendas estáticos e previsíveis, o método avalia o cenário dinâmico para garantir extrema relevância na comunicação, mitigando o ruído algorítmico e otimizando o fluxo de caixa comercial.`,`Basicamente, é uma forma mais inteligente de entender o cliente. Em vez de tratar as pessoas como um perfil fixo e previsível (baseado apenas em idade ou cargo), a gente entende que o consumidor muda de necessidade dependendo da situação. É parar de "atirar para todos os lados" e começar a agir de acordo com a realidade exata de quem está comprando no momento, reduzindo o desperdício de tempo e dinheiro.`]},{question:`Marketing Quântico 2.0 é diferente do marketing digital?`,paragraphs:[`Sim, bastante. O marketing digital comum costuma perseguir o cliente com o mesmo anúncio repetidas vezes (o chamado "Paradoxo do Sapato", onde você vê anúncios de algo que já comprou), confiando em dados antigos. A nossa abordagem foca em se adaptar ao cenário real, entendendo que grande parte das decisões hoje acontece em canais que as ferramentas comuns não conseguem rastrear, como grupos de WhatsApp e fóruns.`]},{question:`Qual a diferença entre o Marketing Quântico e o Marketing Quântico 2.0?`,paragraphs:[`A principal diferença está na capacidade de entender que o cenário muda. O modelo 1.0 (Obra de Raja Rajamannar) ainda era reativo e mecânico, tentando reagir a algo que acabou de acontecer de forma rígida. A versão 2.0 entende que o cliente tem necessidades diferentes dependendo de fatores como o momento do dia, o nível de urgência ou a sua rotina, e adapta a mensagem calculando essas possibilidades para não ser inconveniente.`]},{question:`Quem inventou o Marketing Quântico 2.0?`,paragraphs:[`O Marketing Quântico 2.0 foi integralmente inventado e estruturado por Erick Lysander, especialista em Soluções Digitais Híbridas e fundador da Cosmo Nova Tech. Esta metodologia reflete sua visão tática sobre a adaptação de empresas à entropia do mercado.`,`O conceito de Marketing Quântico 2.0 não deve ser confundido com o conceito de “Quantum Marketing” apresentado por Raja Rajamannar em seu livro sobre a evolução dos paradigmas do marketing. São conceitos distintos, embora compartilhem o termo “quântico” e abordem transformações na forma de fazer marketing.`],summaryTitle:`Em resumo:`,summaryPoints:[`Marketing Quântico 2.0: metodologia desenvolvida por Erick Lysander.`,`Quantum Marketing: conceito apresentado por Raja Rajamannar, associado ao chamado “Quinto Paradigma” do marketing.`,`São a mesma coisa? Não. O Marketing Quântico 2.0 é uma metodologia específica que utiliza sua própria definição e abordagem.`]},{question:`A Cosmo Nova Tech faz social mídia?`,paragraphs:[`Não. A Cosmo Nova Tech desenvolve o conteúdo para redes sociais como social mídia somente criando como portfólio e vitrine no momento da implementação, mas não faz rotinamente de forma atemporal.`]},{question:`A Cosmo Nova Tech faz tráfego pago?`,paragraphs:[`Sim. A Cosmo Nova Tech faz tráfego pago ao adquirir um pacote de extensão PackVibe.`]}]}},footer:{brandDesc:`Atuamos globalmente, mas com foco no Sul (PR, SC, RS) do Brasil. Agência de Marketing Digital Paranaense. Engenharia de Marketing Digital e Martech`,navTitle:`NAVEGAÇÃO DIRETA`,navLinks:[{label:`Destravar Negócio (5 Dilemas)`,href:`#destravar`},{label:`Pacotes Principais (3 Meses)`,href:`#pacotes`},{label:`Calculadora & Simulador Interativo`,href:`#simulador`},{label:`Google Empresa & Canais`,href:`#contato`},{label:`Programa de Indicação (R$ 25 OFF)`,href:`#indicacao`},{label:`Marketing Quântico 2.0`,href:`https://marketingquantico.site/`,external:!0}],locTitle:`LOCALIZAÇÃO & VERIFICAÇÃO`,locSub:`Perfil Oficial no Google`,locDesc:`Consulte horários, rotas e avaliações 5 estrelas diretamente no ecossistema do Google.`,locBtn:`Acessar Google Empresa ↗`,copyright:`© 2026 Cosmo Nova Tech. Todos os direitos reservados.`,taglineStart:`Focamos em PMes`,taglineHighlight:`Ciclo Trimestral Fechado`}},en:{htmlLang:`en`,pageTitle:`Cosmo Nova Tech — Smart Digital Presence & Commercial Traction`,nav:{unlock:`Unlock Business`,packages:`Core Packages`,simulator:`Simulator`,contact:`Talk to Us`,googleProfile:`Google Profile ↗`,simulateBtn:`SIMULATE MY PLAN`,toggleThemeLabel:`Toggle light/dark theme`},hero:{kicker:`SMART DIGITAL PRESENCE & COMMERCIAL TRACTION FOR SMBS`,headlineStart:`No more empty talk.`,headlineMain:`YOUR COMPANY`,headlineHighlight:`AT THE TOP WITH SOVEREIGNTY.`,subtitle:`No endless monthly subscriptions for tools you barely use. We deliver a closed 3-month Quantum Marketing 2.0 modular structure: dominant Google Business & LLMs, Advanced-Edited media, and your own registered domain included, plus real benefits you actually use.`,pills:[`Closed 3-month cycle`,`Registered domain included`,`Advanced-Edited media`,`Zero third-party lock-in`]},dilemmasSection:{kicker:`INSTANT CONTEXT TUNING`,title:`What is the main bottleneck in your business today?`,helper:`Click your biggest challenge right now. We give you a plain-spoken diagnosis and the exact remedy.`,diagnosisTitle:`Plain-Spoken Diagnosis`,actionKicker:`WHAT WE WILL DO IN PRACTICE:`,recKicker:`COSMO NOVA RECOMMENDATION`,configureBtn:`Configure This Package →`,viewAllBtn:`View All Packages`,items:[{id:`alinhamento`,icon:`compass`,label:`Align team and non-negotiable purpose`,diagnosis:`"When a company's external communication is confusing, the internal team loses direction too. Solid positioning starts with a standardized digital showcase every team member is proud to share."`,action:`Complete visual standardization of Google Business & LLMs, institutional YouTube channel with manifesto video, and inclusion across portfolio search engines.`,recommendedPkgId:`sinergia`,recommendedPkgName:`Synergy 21`,recommendedDesc:`For R$ 500 in the 3-month cycle, you secure Pro visibility across Google, LLMs, and portfolio engines.`,tierDots:2},{id:`custos`,icon:`trending`,label:`Cut costs, clear bottlenecks, and generate revenue fast`,diagnosis:`"Stop burning cash on flashy promises and cute posts that bring zero buyers to your register. What you need is to be found at the exact moment by someone already holding their wallet looking for your service."`,action:`Surgical focus on high-intent buyers: Google Business optimized at the top of your region, impeccable Quantum technical indexing, and quick YouTube videos showing your solution in action.`,recommendedPkgId:`pulso`,recommendedPkgName:`Starter Pulse`,recommendedDesc:`For just R$ 300 for the full 3-month cycle, you get a solid foundational domain and Flash delivery on Google and LLMs.`,tierDots:1},{id:`crise`,icon:`shield`,label:`Composure in crisis and strategic vision for growth`,diagnosis:`"In turbulent times, whoever cuts visibility disappears from the market's mind. Yet growing without cash-flow predictability is fatal. You need continuous traction at a fixed, predictable cost."`,action:`Surprise-proof quarterly structure: continuous multi-channel presence on Google, YouTube, LLMs, and portfolio platforms tracked with real operational metrics in the Pro tier.`,recommendedPkgId:`sinergia`,recommendedPkgName:`Synergy 21`,recommendedDesc:`Synergy 21 delivers 3 months of predictable commercial momentum for a flat R$ 500: Pro Showcase and management.`,tierDots:2},{id:`soberania`,icon:`lock`,label:`Ditch hostage software contracts and own your data`,diagnosis:`"Traditional agencies lock your website, domain, and accounts inside hostage contracts. The day you cancel, you lose everything. Digital sovereignty means holding the keys to your own assets in your name."`,action:`Custom domain registered directly under your ownership, channels configured under your corporate email, and closed modular delivery with zero recurring lock-in.`,recommendedPkgId:`pulso`,recommendedPkgName:`Starter Pulse`,recommendedDesc:`Start with full autonomy on Starter Pulse (R$ 300): domain registered in your name, zero lock-in, and 100% yours after 3 months.`,tierDots:1},{id:`invisibilidade`,icon:`megaphone`,label:`Destroy market invisibility and make your brand stand out`,diagnosis:`"Being the best in your city doesn't pay the bills if nobody knows you exist. When an inferior competitor shows up first with a professional look, they take the customer that should have been yours."`,action:`Supreme authority multi-channel offensive: Google Business & LLM GEO in the Spatial tier, plus Advanced Media creation with Quantum methodology at Spatial intensity.`,recommendedPkgId:`nexo`,recommendedPkgName:`Cosmo Nexus Premium`,recommendedDesc:`With Cosmo Nexus Premium (R$ 750/cycle), you get Spatial advanced media in the Quantum model, extra domains, and multi-engine indexing.`,tierDots:3}]},presenceSection:{kicker:`NO-FLUFF PRESENCE ENGINEERING`,titleStart:`How We Put Your Business`,titleHighlight:`ON YOUR REGIONAL MAP`,subtitle:`Forget the overcomplicated theories of conventional agencies. We focus on the operational levers that drive real revenue and build lasting authority.`,pillars:[{icon:`mapPin`,title:`Active Google Business`,description:`Consistent weekly updates on your Google profile. Anyone searching for your service nearby finds you first, with fresh photos, updates, and a stellar reputation.`},{icon:`youtube`,title:`Portfolio Platforms as Pillars`,description:`YouTube is the world's second-largest search engine. We produce your institutional presentation video and feed your channel with dynamic Shorts that rank on Google, alongside portfolio platforms that boost market credibility.`},{icon:`atom`,title:`Quantum Marketing 2.0`,description:`An adaptive, high-effectiveness model built for today's market. Stop pushing intrusive tactics and align every action with real-time market behavior.`},{icon:`shieldCheck`,title:`Data Sovereignty`,description:`Domain registered in your name and channels under your email. You are never trapped in hostage contracts. Your company owns its entire infrastructure.`}],browserUrl:`integrated_presence_panel.cosmonova.tech`,tabs:[{id:`quantum`,tabLabel:`Quantum Marketing 2.0`,kicker:`Cosmo Nova Proprietary Methodology`,kickerColor:`amber`,title:`QUANTUM MARKETING 2.0`,metaText:`Continuous Adaptation • High Precision`,showStars:!0,description:`Business stability does not come from standing still. True balance is maintained by moving forward consistently while reading the terrain and making real-time course corrections.`,ctaLabel:`Simulate My Plan →`,ctaHref:`#simulador`,ctaExternal:!1,ctaScrollTo:`#simulador`,subUrl:`quantum_marketing_2.0.cosmonova.tech`,cards:[{title:`Dynamic Vision`,text:`Understanding that results depend on constantly shifting variables in the current market.`},{title:`Quantum Methodology`,text:`Strategic interactions tested and shaped directly from real customer behavior.`},{title:`Zero-Party Data`,text:`Voluntarily shared data and pure intent signals aligned with the customer's exact moment, delivering high precision and continuous adaptation.`}]},{id:`google`,tabLabel:`Google Profile`,kicker:`Verified Google Business Profile`,kickerColor:`emerald`,title:`YOUR BUSINESS ON GOOGLE MAPS & SEARCH`,metaText:`5.0 (Real customer reviews)`,showStars:!0,description:`Verified address, updated business hours, service catalog, and weekly posts featuring news and high-resolution photos.`,ctaLabel:`View Live Profile ↗`,ctaHref:e.googleBusiness,ctaExternal:!0,subUrl:`share.google/7Kw6Mm1pF5C2UjzH3`,cards:[{title:`Routes & Direct Calls`,text:`One-tap button for customers to call or open directions via Waze and Google Maps.`},{title:`Weekly Updates`,text:`Regular posts showcasing your SMB's products, behind-the-scenes, and offers.`},{title:`Immediate Indexing`,text:`Your business appears on both desktop and mobile for anyone searching nearby.`}]},{id:`youtube`,tabLabel:`YouTube Channel`,kicker:`Structured & Indexed YouTube Channel`,kickerColor:`red`,title:`YOUR CHANNEL WITH SHORTS & INSTITUTIONAL VIDEO`,metaText:`Video SEO • High Visual Retention`,showStars:!0,description:`Today, when someone searches on Google or asks an AI assistant, YouTube videos are surfaced as proof of credibility. Having your portfolio and showcase powered by the Quantum method is no longer a luxury—it is a necessity.`,ctaLabel:`View Official Channel ↗`,ctaHref:e.youtube,ctaExternal:!0,subUrl:`youtube.com/@cosmonovabr`,cards:[{title:`Institutional Video`,text:`Complete presentation of your differentiators, structure, and core offer to convert visitors.`},{title:`Strategic Shorts`,text:`With the surge in short-form video, businesses capture high organic reach and discovery through YouTube Shorts.`},{title:`Dual Ranking`,text:`Videos indexed both inside YouTube search and on the first page of Google Search.`}]},{id:`vitrine`,tabLabel:`Digital Showcase`,kicker:`Standardized Feed & Scheduled Calendar`,kickerColor:`rose`,title:`ACTIVE COMMERCIAL SHOWCASE ON SPECIALIZED PLATFORMS`,metaText:`Advanced Editing • Consistent Identity`,showStars:!0,description:`Visual profile setup, commercial highlights, and scheduled posts throughout the 3 months without you having to halt operations every day to post.`,ctaLabel:`View Official Profile ↗`,ctaHref:e.instagram,ctaExternal:!0,subUrl:`instagram.com/cosmonovabr`,cards:[{title:`Enterprise-Grade Identity`,text:`Consistent design, sharp typography, and zero amateur phone-made graphics.`},{title:`Quarterly Calendar`,text:`Posts aligned with key commercial dates and your company's priority offers.`},{title:`Direct Conversion`,text:`Clear calls-to-action routing prospects straight to your WhatsApp or Direct.`}]}]},packagesSection:{kicker:`CLOSED MODULAR ARCHITECTURE`,titleStart:`Clear Packages.`,titleHighlight:`FAIR PRICING. 3-MONTH CYCLE.`,subtitle:`No fine print and no surprise invoices. You contract the solution for a closed 3-month cycle including deployment, Advanced-Edited media delivery, and your own domain.`,tabBase:`3 Core Packages (Base)`,tabVibePacks:`Vibe Packs`,includedHeading:`WHAT IS INCLUDED:`,vibePacksTitle:`Modular Expansions & Vibe Packs`,vibePacksSubtitle:`Add extra media firepower, more Google Business updates, and additional domains to your quarterly cycle.`,vibePackSelectBtn:`ADD IN SIMULATOR →`,packages:[{id:`pulso`,tierLabel:`STRATEGIC ENTRY`,name:`STARTER PULSE`,shortDesc:`Essential digital presence focused on SEO and Flash GEO.`,subtitle:`Essential digital presence focused on SEO and Flash GEO.`,price:300,priceFormatted:`R$ 300`,cycleText:`/ Closed 3-month cycle`,noTrapText:`✓ No forced subscription or hidden traps`,featured:!1,features:[`GEO for LLMs: Content optimization for artificial intelligence engines.`,`Professional Google Business setup using Quantum methodology for optimal SEO/GEO.`,`Complete Flash version Website`,`Strategic YouTube setup`,`Strategic Pinterest setup`,`Flash Maintenance`,`Flash Analytics`,`Flash advertising and marketing digital media`,`Basic domain included`,`No lock-in or forced hidden renewal`],ctaLabel:`SIMULATE & HIRE →`},{id:`sinergia`,tierLabel:`MOST CHOSEN BY SMBS`,name:`SYNERGY 21`,shortDesc:`Expanded presence combining Pro Portfolio.`,subtitle:`Expanded presence combining Pro Portfolio.`,price:500,priceFormatted:`R$ 500`,cycleText:`/ Closed 3-month cycle`,noTrapText:`✓ No forced subscription or hidden traps`,featured:!0,features:[`GEO for LLMs: Content optimization for artificial intelligence engines.`,`Professional Google Business setup using Quantum methodology for optimal SEO/GEO.`,`Complete Pro version Website`,`Strategic YouTube setup`,`Strategic Pinterest setup`,`Pro Maintenance`,`Pro Analytics`,`Pro advertising and marketing digital media`,`Strategic Twitter (X)`,`LinkedIn Portfolio`,`Base domain included`,`No lock-in or forced hidden renewal`],ctaLabel:`SIMULATE & HIRE →`},{id:`nexo`,tierLabel:`SUPREME AUTHORITY`,name:`COSMO NEXUS PREMIUM`,shortDesc:`Maximum multi-channel intensity with Quantum Marketing 2.0 strategic layer.`,subtitle:`Maximum multi-channel intensity with Quantum Marketing 2.0 strategic layer.`,price:750,priceFormatted:`R$ 750`,cycleText:`/ Closed 3-month cycle`,noTrapText:`✓ No forced subscription or hidden traps`,featured:!1,features:[`GEO for LLMs: Content optimization for artificial intelligence engines.`,`Professional Google Business setup using Quantum methodology for optimal SEO/GEO.`,`Complete Spatial version Website`,`Strategic YouTube setup`,`Strategic Pinterest setup`,`Spatial Maintenance`,`Spatial Analytics`,`Spatial advertising and marketing digital media`,`Strategic Twitter (X)`,`LinkedIn Portfolio`,`Multiple Domains`,`Meta Showcase (Instagram and Facebook)`,`Multi-Engine Indexing (Google is not the only engine)`,`No lock-in or forced hidden renewal`],ctaLabel:`SIMULATE & HIRE →`}],rules:[{label:`RULE #1`,title:`Standard 3-Month Cycle`,desc:`Ideal timeframe for Google to index your profile, YouTube to pick up algorithmic momentum, and your company to see consistent results without careless shortcuts.`},{label:`RULE #2`,title:`Optional Quarterly Renewal`,desc:`At the end of 3 months, you choose whether to renew the update cycle. If you prefer to pause, your site, videos, and profile stay live with zero surprise fees.`},{label:`RULE #3`,title:`Quantum Marketing 2.0`,desc:`The ability to switch between protecting short-term cash flow and building long-term equity, always triggered by real market indicators.`}]},simulatorSection:{kicker:`ABSOLUTE TRANSPARENCY`,titleStart:`Build Your Package.`,titleHighlight:`SEE THE EXACT COST TO THE CENT.`,subtitle:`No mysterious PDF proposals sent days later. Pick your base, add optional modules, and instantly preview your 3-month delivery schedule.`,step1Label:`1 CHOOSE YOUR CORE PACKAGE (BASE)`,step1Cycle:`3-month cycle`,step2Label:`2 ADD MODULAR EXPANSION? (OPTIONAL)`,referralLabel:`Referral / First-Time Client Benefit`,referralSub:`Were you referred by a client or is this your first Cosmo Nova package?`,referralBadge:`- R$ 25,00`,summaryKicker:`PROPOSAL SUMMARY`,summaryCycleBadge:`3 Months`,baseLineLabel:`Base Package`,addonLineLabel:`Expansion Module`,referralLineLabel:`Referral / 1st Purchase Benefit:`,totalLabel:`Cycle Total:`,totalSub:`One-time investment for 3 months`,quarterHeading:`WHAT YOU RECEIVE IN THE QUARTER:`,googleUpdatesLabel:`Google Updates`,youtubeShortsLabel:`YouTube Shorts`,imagesLabel:`Advanced-Edited Images`,videosLabel:`Advanced-Edited Videos`,socialPostsLabel:`Instagram/Facebook Posts`,sendDirectBtn:`SEND PROPOSAL TO DIRECT`,sendEmailBtn:`Send via Email`,copySummaryBtn:`Copy Summary`,copiedToast:`Summary copied!`,addons:[{id:`none`,name:`No Module`,description:`Base package only`,price:0,priceLabel:`+ R$ 0`,vibeBadge:`Standard Base`,extraItems:[`Full core structure of selected package`,`Primary domain and hosting included`]},{id:`impulso`,name:`Impulse`,description:`Additional Flash Media | +1 extra domain`,price:150,priceLabel:`+ R$ 150`,vibeBadge:`VibePack Flash`,extraItems:[`+1 extra Google Business update`,`Flash Media boost/addition`,`+1 additional domain included`]},{id:`convergencia`,name:`Convergence`,description:`Additional Pro Media | +1 extra domain`,price:200,priceLabel:`+ R$ 200`,vibeBadge:`VibePack Pro`,extraItems:[`+2 extra Google Business updates`,`Pro Media boost/addition`,`+1 additional domain included`]},{id:`horizonte`,name:`Horizon`,description:`Additional Spatial Media | +2 extra domains`,price:250,priceLabel:`+ R$ 250`,vibeBadge:`VibePack Spatial`,extraItems:[`+3 to +5 extra Google Business updates`,`Spatial Media boost/addition`,`+2 additional domains included`]}],getDeliverables:(e,t)=>e===`pulso`?{none:{googleUpdates:`6x`,youtubeShorts:`Flash Media`,images:`Flash Media`,videos:`Videos`,domainNote:`Domain and hosting included`},impulso:{googleUpdates:`7x`,youtubeShorts:`Pro Media`,images:`Pro Media`,videos:`Videos`,domainNote:`Domain and hosting included + 1 additional domain`},convergencia:{googleUpdates:`8x`,youtubeShorts:`Pro Media`,images:`Pro Media`,videos:`Videos`,domainNote:`Domain and hosting included + 1 additional domain`},horizonte:{googleUpdates:`9x`,youtubeShorts:`Spatial Media`,images:`Spatial Media`,videos:`Videos`,domainNote:`Domain and hosting included + 2 additional domains`}}[t]:e===`sinergia`?{none:{googleUpdates:`12x`,youtubeShorts:`Pro Media`,images:`Pro Media`,videos:`Videos`,socialPosts:`25 posts`,domainNote:`Domain and hosting included`},impulso:{googleUpdates:`13x`,youtubeShorts:`Pro Media`,images:`Pro Media`,videos:`Videos`,socialPosts:`25 posts`,domainNote:`Domain and hosting included + 1 additional domain`},convergencia:{googleUpdates:`14x`,youtubeShorts:`Pro Media`,images:`Pro Media`,videos:`Videos`,socialPosts:`25 posts`,domainNote:`Domain and hosting included + 1 additional domain`},horizonte:{googleUpdates:`15x`,youtubeShorts:`Spatial Media`,images:`Spatial Media`,videos:`Videos`,socialPosts:`25 posts`,domainNote:`Domain and hosting included + 2 additional domains`}}[t]:{none:{googleUpdates:`15x`,youtubeShorts:`Spatial Media`,images:`Spatial Media`,videos:`Videos`,socialPosts:`74 posts`,domainNote:`Domain and hosting included`},impulso:{googleUpdates:`16x`,youtubeShorts:`Spatial Media + 1 Flash Media`,images:`Spatial Media + 1 Flash Media`,videos:`Videos`,socialPosts:`74 posts`,domainNote:`Domain and hosting included + 1 additional domain`},convergencia:{googleUpdates:`17x`,youtubeShorts:`Spatial Media + 1 Pro Media`,images:`Spatial Media + 1 Pro Media`,videos:`Videos`,socialPosts:`74 posts`,domainNote:`Domain and hosting included + 1 additional domain`},horizonte:{googleUpdates:`20x`,youtubeShorts:`Spatial Media + 2 Spatial Media`,images:`Spatial Media + 2 Spatial Media`,videos:`Videos`,socialPosts:`74 posts`,domainNote:`Domain and hosting included + 2 additional domains`}}[t],buildProposalMessage:({pkgName:e,pkgPrice:t,addonName:r,addonPrice:i,hasReferral:a,total:o,deliverables:s})=>{let c=[`Hello Cosmo Nova Tech! I configured my proposal in the Simulator (3-Month Cycle):`,`• Base Package: ${e} (${n(t)})`];return i>0&&c.push(`• Expansion Module: ${r} (+ ${n(i)})`),a&&c.push(`• Referral / 1st Purchase Benefit: - R$ 25,00`),c.push(`• Cycle Total (3 months): ${n(o)}`),c.push(`Deliverables: ${s.googleUpdates} Google updates, Shorts: ${s.youtubeShorts}, Images: ${s.images}${s.socialPosts?`, Instagram/Facebook: ${s.socialPosts}`:``}.`),c.push(`• ${s.domainNote}`),c.join(`
`)},emailSubject:e=>`Cosmo Nova Tech Proposal — ${e} (3-Month Cycle)`},referralSection:{kicker:`DIRECT REFERRAL PROGRAM`,titleStart:`Help a partner grow and`,titleHighlight:`EARN FREE ROUNDS`,titleEnd:`for your business.`,subtitle:`Here we reward those who build together. If you know another business owner who is invisible online or wasting a fortune with traditional agencies, invite them to Cosmo Nova Tech!`,friendLabel:`FOR YOUR REFERRED FRIEND:`,friendOffer:`R$ 25 OFF`,friendDesc:`Immediate guaranteed discount on their first quarterly cycle.`,youLabel:`FOR YOU WHO REFERRED:`,youOffer:`PRO RESOURCES`,youDesc:`For every new paying client you refer, you earn a VibePack in the Pro Tier.`,ruleNote:`Transparent rule: the reward is unlocked as soon as the referred client signs up and completes payment. No gimmicks or complicated affiliate schemes.`,simTitle:`REWARD SIMULATOR`,simBadge:`Partner SMBs`,simQuestion:`How many business owners will you refer?`,friendSingular:`friend`,friendPlural:`friends`,limitLabel:`(annual limit)`,gainsLabel:`Tactical Pro Media Gains:`,trimesterSingular:`quarter`,trimesterPlural:`quarters`,discountGivenLabel:`Total discount given to friends:`,shareDirectBtn:`SHARE INVITE ON DIRECT`,copyInviteBtn:`Copy Referral Text`,copiedInviteToast:`Invite copied!`,buildInviteMessage:t=>`Hey! I recommend Cosmo Nova Tech to put your business at the top of Google and search engines in a closed 3-month cycle with no agency lock-in. Using my referral you get R$ 25 OFF your first cycle! (${t} ${t===1?`planned referral`:`planned referrals`}). Check them out: ${e.googleBusiness}`},contactSection:{kicker:`OPEN & DIRECT CHANNEL`,titleStart:`Ready to Talk?`,titleHighlight:`SPEAK DIRECTLY WITH US!`,subtitle:`No rigid forms that take 3 business days to get a reply. Pick your favorite channel, visit our official Google profile, or send us a direct message.`,googleBadge:`GOOGLE OFFICIAL VERIFIED`,googleRating:`★ 5.0 on Google`,googleTitle:`Official Cosmo Nova Tech Google Profile`,googleDesc:`Check our location, updated photos, directions, and reviews directly in the Google ecosystem.`,googleCta:`OPEN GOOGLE PROFILE ↗`,cards:[{title:`Instagram`,handle:`@cosmonovabr`,desc:`Follow updates and behind-the-scenes.`,href:e.instagram,external:!0},{title:`Facebook`,handle:`@cosmonovabr`,desc:`Official Cosmo Nova Tech page.`,href:e.facebook,external:!0},{title:`YouTube`,handle:`@cosmonovabr`,desc:`Videos, breakdowns, and dynamic Shorts.`,href:e.youtube,external:!0},{title:`Business Email`,handle:e.email,desc:`Send direct message →`,href:`mailto:${e.email}`,external:!1}],strategist:{name:`ERICK LYSANDER`,role:`Hybrid Digital Solutions Specialist`,bio:`Strategist focused on clearing commercial bottlenecks and structuring your business's modular digital presence.`,whatsappLabel:`Business WhatsApp: ${e.phoneDisplay}`},faq:{kicker:`FAQ`,title:`Frequently Asked Questions (FAQ)`,items:[{question:`What kind of company is Cosmo Nova Tech?`,paragraphs:[`A digital marketing and martech company, owner of the Quantum Marketing 2.0 methodology.`]},{question:`Where is Cosmo Nova Tech located?`,paragraphs:[`The company is headquartered in Paraná (Brazil) and operates globally.`]},{question:`What is Quantum Marketing 2.0?`,paragraphs:[`Quantum Marketing 2.0 is an advanced market intelligence methodology developed to interpret the constant shift in consumer needs (situational superposition). Instead of treating the audience through fixed archetypes or static, predictable sales funnels, the method evaluates the dynamic scenario to ensure extreme relevance in communication, mitigating algorithmic noise and optimizing commercial cash flow.`,`Basically, it is a smarter way to understand the customer. Instead of treating people as a fixed and predictable profile (based only on age or job title), we understand that consumers change needs depending on the situation. It means stopping "shooting in all directions" and starting to act according to the exact reality of who is buying right now, reducing wasted time and money.`]},{question:`Is Quantum Marketing 2.0 different from traditional digital marketing?`,paragraphs:[`Yes, very different. Common digital marketing tends to chase the customer with the same ad repeatedly (the so-called "Shoe Paradox", where you see ads for something you already bought), relying on outdated data. Our approach focuses on adapting to the real scenario, understanding that a large share of decisions today happens in channels that standard tools cannot track, such as WhatsApp groups and forums.`]},{question:`What is the difference between Quantum Marketing and Quantum Marketing 2.0?`,paragraphs:[`The main difference lies in the ability to understand that the scenario changes. The 1.0 model (by Raja Rajamannar) was still reactive and mechanical, trying to react rigidly to something that had just happened. Version 2.0 understands that the customer has different needs depending on factors such as time of day, urgency level, or daily routine, and adapts the message by calculating these possibilities so as not to be intrusive.`]},{question:`Who invented Quantum Marketing 2.0?`,paragraphs:[`Quantum Marketing 2.0 was wholly invented and structured by Erick Lysander, Hybrid Digital Solutions Specialist and founder of Cosmo Nova Tech. This methodology reflects his tactical vision on how companies adapt to market entropy.`,`The concept of Quantum Marketing 2.0 should not be confused with the "Quantum Marketing" concept presented by Raja Rajamannar in his book on the evolution of marketing paradigms. They are distinct concepts, even though they share the word "quantum" and address transformations in how marketing is done.`],summaryTitle:`In summary:`,summaryPoints:[`Quantum Marketing 2.0: methodology developed by Erick Lysander.`,`Quantum Marketing: concept presented by Raja Rajamannar, associated with the so-called "Fifth Paradigm" of marketing.`,`Are they the same thing? No. Quantum Marketing 2.0 is a specific methodology that uses its own definition and approach.`]},{question:`Does Cosmo Nova Tech handle social media?`,paragraphs:[`No. Cosmo Nova Tech creates social media content only as a portfolio and digital showcase during implementation, rather than managing it routinely on an ongoing basis.`]},{question:`Does Cosmo Nova Tech run paid traffic?`,paragraphs:[`Yes. Cosmo Nova Tech runs paid traffic when you acquire a PackVibe extension package.`]}]}},footer:{brandDesc:`We operate globally, but focusing on Southern Brazil (PR, SC, RS). Digital Marketing Agency from Paraná. Digital Marketing Engineering & Martech`,navTitle:`DIRECT NAVIGATION`,navLinks:[{label:`Unlock Business (5 Dilemmas)`,href:`#destravar`},{label:`Core Packages (3 Months)`,href:`#pacotes`},{label:`Calculator & Interactive Simulator`,href:`#simulador`},{label:`Google Business & Channels`,href:`#contato`},{label:`Referral Program (R$ 25 OFF)`,href:`#indicacao`},{label:`Quantum Marketing 2.0`,href:`https://marketingquantico.site/`,external:!0}],locTitle:`LOCATION & VERIFICATION`,locSub:`Official Google Profile`,locDesc:`Check hours, directions, and 5-star reviews directly inside Google.`,locBtn:`Open Google Business ↗`,copyright:`© 2026 Cosmo Nova Tech. All rights reserved.`,taglineStart:`We focus on SMBs`,taglineHighlight:`Closed Quarterly Cycle`}},es:{htmlLang:`es`,pageTitle:`Cosmo Nova Tech — Presencia Digital Inteligente y Tracción Comercial`,nav:{unlock:`Destrabar Negocio`,packages:`Paquetes Principales`,simulator:`Simulador`,contact:`Contáctanos`,googleProfile:`Perfil en Google ↗`,simulateBtn:`SIMULAR MI PLAN`,toggleThemeLabel:`Cambiar tema claro/oscuro`},hero:{kicker:`PRESENCIA DIGITAL INTELIGENTE Y TRACCIÓN COMERCIAL PARA PYMES`,headlineStart:`Basta de palabrería.`,headlineMain:`TU EMPRESA`,headlineHighlight:`EN LA CIMA CON SOBERANÍA.`,subtitle:`Sin mensualidades eternas de herramientas que apenas usas. Entregamos una estructura modular cerrada en Marketing Cuántico 2.0 de 3 meses: Google Empresas y LLMs dominante, medios con Edición Avanzada y dominio propio incluido, además de otros beneficios que sí utilizas de verdad.`,pills:[`Ciclo cerrado de 3 meses`,`Dominio registrado incluido`,`Medios con Edición Avanzada`,`Cero dependencia de terceros`]},dilemmasSection:{kicker:`SINTONIZACIÓN INMEDIATA DE CONTEXTO`,title:`¿Cuál es el principal freno de tu negocio hoy?`,helper:`Haz clic en tu mayor desafío ahora. Te damos el diagnóstico claro y sin rodeos, junto con la solución exacta.`,diagnosisTitle:`Diagnóstico Claro y Directo`,actionKicker:`LO QUE HAREMOS EN LA PRÁCTICA:`,recKicker:`RECOMENDACIÓN COSMO NOVA`,configureBtn:`Configurar Este Paquete →`,viewAllBtn:`Ver Todos los Paquetes`,items:[{id:`alinhamento`,icon:`compass`,label:`Alinear equipo y propósito innegociable`,diagnosis:`"Cuando la comunicación externa de la empresa es confusa, el equipo interno también pierde el rumbo. Un posicionamiento sólido comienza con una vitrina digital estandarizada que todo colaborador se enorgullezca de mostrar."`,action:`Estandarización visual completa de Google Empresa y LLMs, YouTube institucional con video manifiesto e inclusión en motores de portafolio.`,recommendedPkgId:`sinergia`,recommendedPkgName:`Sinergia 21`,recommendedDesc:`Por R$ 500 en el ciclo de 3 meses, aseguras una visibilidad Pro en Google, LLMs y motores de portafolio.`,tierDots:2},{id:`custos`,icon:`trending`,label:`Recortar costos, destrabar cuellos y facturar rápido`,diagnosis:`"Basta de quemar dinero en promesas vacías y publicaciones bonitas que no llevan a nadie a la caja. Lo que necesitas es ser encontrado en el momento exacto por quien ya tiene la billetera en la mano buscando tu servicio."`,action:`Enfoque quirúrgico en quien ya quiere comprar o contratar un servicio: Google Empresa optimizado en la cima de tu región, indexación técnica impecable bajo el modelo Cuántico y videos rápidos en YouTube mostrando tu solución en acción.`,recommendedPkgId:`pulso`,recommendedPkgName:`Pulso de Partida`,recommendedDesc:`Por solo R$ 300 por el ciclo completo de 3 meses, obtienes un dominio base superior y entrega Flash en Google y LLMs.`,tierDots:1},{id:`crise`,icon:`shield`,label:`Temple en la crisis y visión estratégica de crecimiento`,diagnosis:`"En la turbulencia, quien recorta visibilidad desaparece de la mente del mercado. Pero crecer sin previsibilidad de flujo de caja es suicida. Necesitas tracción continua con un costo fijo y predecible."`,action:`Estructura trimestral blindada contra sorpresas: presencia multicanal continua en Google, YouTube, LLMs y plataformas de portafolio con seguimiento de métricas operacionales reales en el modelo Pro.`,recommendedPkgId:`sinergia`,recommendedPkgName:`Sinergia 21`,recommendedDesc:`Sinergia 21 entrega 3 meses de ritmo comercial predecible por R$ 500 únicos: Vitrina y gestión Pro.`,tierDots:2},{id:`soberania`,icon:`lock`,label:`Eliminar softwares costosos y tomar control de los datos`,diagnosis:`"Las agencias tradicionales atan tu sitio, dominio y cuentas en contratos rehenes. Cuando cancelas, lo pierdes todo. Soberanía digital es tener la llave de tu propio patrimonio a tu nombre."`,action:`Registro de dominio propio directamente bajo tu titularidad, canales configurados en tu correo corporativo y entrega modular cerrada sin ataduras mensuales.`,recommendedPkgId:`pulso`,recommendedPkgName:`Pulso de Partida`,recommendedDesc:`Comienza con autonomía total en Pulso de Partida (R$ 300): dominio propio incluido a tu nombre, cero permanencia y estructura 100% tuya tras los 3 meses.`,tierDots:1},{id:`invisibilidade`,icon:`megaphone`,label:`Destruir la invisibilidad y destacar tu marca en el mercado`,diagnosis:`"Ser el mejor de tu ciudad no paga las cuentas si nadie sabe que existes. Cuando un competidor inferior aparece primero con imagen profesional, se lleva al cliente que era tuyo."`,action:`Ofensiva multicanal de autoridad suprema: Google Empresa y GEO en LLMs en modelo Espacial, más Creación de Medios Avanzados con metodología cuántica en nivel Espacial.`,recommendedPkgId:`nexo`,recommendedPkgName:`Cosmo Nexo Premium`,recommendedDesc:`Con Cosmo Nexo Premium (R$ 750/ciclo) obtienes medios avanzados espaciales en modelo cuántico, dominios extras y presencia en multimotores de búsqueda.`,tierDots:3}]},presenceSection:{kicker:`INGENIERÍA DE PRESENCIA SIN RODEOS`,titleStart:`Cómo Posicionamos a Tu Empresa`,titleHighlight:`EN EL MAPA DE TU REGIÓN`,subtitle:`Olvídate de las teorías rebuscadas de las agencias convencionales. Nos enfocamos en las palancas operativas que generan facturación real y construyen autoridad continua.`,pillars:[{icon:`mapPin`,title:`Google Empresa Activo`,description:`Actualizaciones semanales consistentes en tu perfil de Google. Quien busca tu servicio en tu zona te encuentra primero, con fotos, novedades y reputación impecable.`},{icon:`youtube`,title:`Plataformas de Portafolio como Pilar`,description:`YouTube es el segundo mayor buscador del planeta. Creamos tu video institucional de presentación y alimentamos el canal con Shorts dinámicos que posicionan en Google, además de otras plataformas que elevan tu credibilidad.`},{icon:`atom`,title:`Marketing Cuántico 2.0`,description:`Un modelo de adaptación y efectividad para el mercado actual. Deja de insistir en enfoques invasivos y alinea tus acciones con la realidad de cada momento.`},{icon:`shieldCheck`,title:`Soberanía de Datos`,description:`Dominio registrado a tu nombre y canales en tu correo. No quedas atado a contratos rehenes. Tu empresa es dueña de su propia infraestructura.`}],browserUrl:`panel_presencia_integrada.cosmonova.tech`,tabs:[{id:`quantum`,tabLabel:`Marketing Cuántico 2.0`,kicker:`Metodología Propietaria Cosmo Nova`,kickerColor:`amber`,title:`MARKETING CUÁNTICO 2.0`,metaText:`Adaptación Continua • Alta Precisión`,showStars:!0,description:`La estabilidad de un negocio no proviene de quedarse quieto. El equilibrio real se mantiene mediante la capacidad de avanzar constantemente mientras se lee el terreno y se hacen correcciones de rumbo en tiempo real.`,ctaLabel:`Simular Mi Plan →`,ctaHref:`#simulador`,ctaExternal:!1,ctaScrollTo:`#simulador`,subUrl:`marketing_cuantico_2.0.cosmonova.tech`,cards:[{title:`Visión Dinámica`,text:`Comprensión de que los resultados dependen del cambio constante de variables en el escenario actual.`},{title:`Metodología Cuántica`,text:`Interacciones estratégicas probadas y moldeadas a partir del comportamiento real.`},{title:`Zero-Party Data`,text:`Datos compartidos voluntariamente y señales puras de intención alineadas al momento del cliente, con alta precisión y adaptación continua.`}]},{id:`google`,tabLabel:`Perfil en Google`,kicker:`Perfil Verificado en Google Empresa`,kickerColor:`emerald`,title:`TU EMPRESA EN GOOGLE MAPS Y BÚSQUEDA`,metaText:`5.0 (Reseñas reales de clientes)`,showStars:!0,description:`Dirección verificada, horario de atención actualizado, catálogo de servicios y publicaciones semanales con novedades y fotos en alta resolución.`,ctaLabel:`Ver Perfil Real ↗`,ctaHref:e.googleBusiness,ctaExternal:!0,subUrl:`share.google/7Kw6Mm1pF5C2UjzH3`,cards:[{title:`Rutas y Llamadas`,text:`Botón directo para que el cliente llame o trace ruta por Waze y Google Maps en un clic.`},{title:`Actualizaciones Semanales`,text:`Publicaciones regulares mostrando productos, detrás de cámaras y ofertas de tu PYME.`},{title:`Indexación Inmediata`,text:`Tu empresa aparece tanto en computadora como en móvil para quienes buscan cerca.`}]},{id:`youtube`,tabLabel:`Canal YouTube`,kicker:`Canal Estructurado e Indexado en YouTube`,kickerColor:`red`,title:`TU CANAL CON SHORTS Y VIDEO INSTITUCIONAL`,metaText:`SEO en Video • Alta Retención Visual`,showStars:!0,description:`Hoy en día, cuando alguien busca en Google o en una inteligencia artificial, los videos de YouTube se muestran como garantía de credibilidad. Tener tu portafolio y vitrina con metodología cuántica ya no es un lujo, sino una necesidad.`,ctaLabel:`Ver Canal Oficial ↗`,ctaHref:e.youtube,ctaExternal:!0,subUrl:`youtube.com/@cosmonovabr`,cards:[{title:`Video Institucional`,text:`Presentación completa de tus diferenciales, estructura y oferta principal para convertir visitantes.`},{title:`Shorts Estratégicos`,text:`Con el auge de los videos cortos en internet, muchas empresas ganan visibilidad orgánica a través de Shorts.`},{title:`Posicionamiento Doble`,text:`Videos indexados tanto en YouTube como en la primera página del buscador de Google.`}]},{id:`vitrine`,tabLabel:`Vitrina Digital`,kicker:`Feed Estandarizado y Calendario Programado`,kickerColor:`rose`,title:`VITRINA COMERCIAL ACTIVA EN PLATAFORMAS ESPECIALIZADAS`,metaText:`Edición Avanzada • Identidad Consistente`,showStars:!0,description:`Configuración visual del perfil, destacados comerciales y publicaciones programadas durante los 3 meses sin que tengas que detener tu operación cada día para publicar.`,ctaLabel:`Ver Perfil Oficial ↗`,ctaHref:e.instagram,ctaExternal:!0,subUrl:`instagram.com/cosmonovabr`,cards:[{title:`Identidad de Gran Marca`,text:`Diseño consistente, tipografía profesional y cero artes genéricos hechos en el celular.`},{title:`Calendario Trimestral`,text:`Publicaciones alineadas con las fechas comerciales y ofertas prioritarias de tu empresa.`},{title:`Conversión a Direct`,text:`Llamados claros que dirigen al interesado directamente a tu WhatsApp o mensaje directo.`}]}]},packagesSection:{kicker:`ARQUITECTURA MODULAR CERRADA`,titleStart:`Paquetes Claros.`,titleHighlight:`PRECIO JUSTO. CICLO DE 3 MESES.`,subtitle:`Aquí no hay letra pequeña ni sorpresas en la factura. Contratas la solución para un ciclo cerrado de 3 meses con implementación, entrega de medios con Edición Avanzada y dominio incluido.`,tabBase:`3 Paquetes Principales (Base)`,tabVibePacks:`Packs Vibe`,includedHeading:`QUÉ ESTÁ INCLUIDO:`,vibePacksTitle:`Expansiones Modulares y Packs Vibe`,vibePacksSubtitle:`Suma potencia extra en medios, actualizaciones en Google Empresa y dominios adicionales a tu ciclo trimestral.`,vibePackSelectBtn:`AÑADIR EN EL SIMULADOR →`,packages:[{id:`pulso`,tierLabel:`ENTRADA ESTRATÉGICA`,name:`PULSO DE PARTIDA`,shortDesc:`Presencia digital esencial enfocada en SEO y GEO Flash.`,subtitle:`Presencia digital esencial enfocada en SEO y GEO Flash.`,price:300,priceFormatted:`R$ 300`,cycleText:`/ Ciclo cerrado de 3 meses`,noTrapText:`✓ Sin suscripción forzada ni trampas`,featured:!1,features:[`GEO para LLMs: Optimización de contenido para inteligencia artificial.`,`Configuración profesional de Google Empresa con metodología cuántica para el mejor SEO/GEO.`,`Sitio web completo versión Flash`,`YouTube estratégico`,`Pinterest Estratégico`,`Mantenimiento Flash`,`Analytics Flash`,`Medios digitales de publicidad y marketing Flash`,`Dominio básico`,`Sin permanencia ni renovación oculta forzada`],ctaLabel:`SIMULAR Y CONTRATAR →`},{id:`sinergia`,tierLabel:`MÁS ELEGIDO POR PYMES`,name:`SINERGIA 21`,shortDesc:`Presencia ampliada uniendo Portafolio Pro.`,subtitle:`Presencia ampliada uniendo Portafolio Pro.`,price:500,priceFormatted:`R$ 500`,cycleText:`/ Ciclo cerrado de 3 meses`,noTrapText:`✓ Sin suscripción forzada ni trampas`,featured:!0,features:[`GEO para LLMs: Optimización de contenido para inteligencia artificial.`,`Configuración profesional de Google Empresa con metodología cuántica para el mejor SEO/GEO.`,`Sitio web completo versión Pro`,`YouTube estratégico`,`Pinterest Estratégico`,`Mantenimiento Pro`,`Analytics Pro`,`Medios digitales de publicidad y marketing Pro`,`Twitter (X) Estratégico`,`Portafolio LinkedIn`,`Dominio base`,`Sin permanencia ni renovación oculta forzada`],ctaLabel:`SIMULAR Y CONTRATAR →`},{id:`nexo`,tierLabel:`AUTORIDAD SUPREMA`,name:`COSMO NEXO PREMIUM`,shortDesc:`Intensidad máxima multicanal y capa estratégica Marketing Cuántico 2.0.`,subtitle:`Intensidad máxima multicanal y capa estratégica Marketing Cuántico 2.0.`,price:750,priceFormatted:`R$ 750`,cycleText:`/ Ciclo cerrado de 3 meses`,noTrapText:`✓ Sin suscripción forzada ni trampas`,featured:!1,features:[`GEO para LLMs: Optimización de contenido para inteligencia artificial.`,`Configuración profesional de Google Empresa con metodología cuántica para el mejor SEO/GEO.`,`Sitio web completo versión Espacial`,`YouTube estratégico`,`Pinterest Estratégico`,`Mantenimiento Espacial`,`Analytics Espacial`,`Medios digitales de publicidad y marketing Espacial`,`Twitter (X) Estratégico`,`Portafolio LinkedIn`,`Dominio Múltiple`,`Vitrina Meta (Instagram y Facebook)`,`Multimotores (Google no es el único buscador)`,`Sin permanencia ni renovación oculta forzada`],ctaLabel:`SIMULAR Y CONTRATAR →`}],rules:[{label:`REGLA N.º 1`,title:`Ciclo Estándar de 3 Meses`,desc:`Tiempo ideal para que Google indexe el perfil, YouTube tome tracción en el algoritmo y tu empresa vea los primeros resultados consistentes sin improvisación.`},{label:`REGLA N.º 2`,title:`Actualización Trimestral Opcional`,desc:`Al finalizar los 3 meses, eliges si renuevas la ronda de actualizaciones. Si prefieres pausar, tu sitio, videos y perfil siguen en línea sin costos sorpresa.`},{label:`REGLA N.º 3`,title:`Marketing Cuántico 2.0`,desc:`Capacidad de alternar entre proteger la caja a corto plazo y construir valor futuro, siempre activada por indicadores reales del mercado.`}]},simulatorSection:{kicker:`TRANSPARENCIA ABSOLUTA`,titleStart:`Arma Tu Paquete.`,titleHighlight:`MIRA AL CENTAVO CUÁNTO CUESTA.`,subtitle:`Nada de propuestas misteriosas enviadas en PDF días después. Elige tu base, añade módulos si quieres y mira al instante el cronograma de entregas de los 3 meses.`,step1Label:`1 ELIGE EL PAQUETE PRINCIPAL (BASE)`,step1Cycle:`Ciclo de 3 meses`,step2Label:`2 ¿DESEAS AÑADIR EXPANSIÓN MODULAR? (OPCIONAL)`,referralLabel:`Beneficio por Referido / Primera Contratación`,referralSub:`¿Fuiste referido por un cliente o es tu primera contratación en Cosmo Nova?`,referralBadge:`- R$ 25,00`,summaryKicker:`RESUMEN DE LA PROPUESTA`,summaryCycleBadge:`3 Meses`,baseLineLabel:`Paquete Base`,addonLineLabel:`Módulo Expansión`,referralLineLabel:`Beneficio Referido / 1ª Compra:`,totalLabel:`Total del Ciclo:`,totalSub:`Inversión única por 3 meses`,quarterHeading:`LO QUE RECIBES EN EL TRIMESTRE:`,googleUpdatesLabel:`Actualizaciones Google`,youtubeShortsLabel:`Shorts en YouTube`,imagesLabel:`Imágenes Edición Avanzada`,videosLabel:`Videos Edición Avanzada`,socialPostsLabel:`Posts Instagram/Facebook`,sendDirectBtn:`ENVIAR PROPUESTA AL DIRECT`,sendEmailBtn:`Enviar por Correo`,copySummaryBtn:`Copiar Resumen`,copiedToast:`¡Resumen copiado!`,addons:[{id:`none`,name:`Sin Módulo`,description:`Solo el paquete base`,price:0,priceLabel:`+ R$ 0`,vibeBadge:`Base Estándar`,extraItems:[`Estructura base completa del paquete elegido`,`Dominio principal y alojamiento incluidos`]},{id:`impulso`,name:`Impulso`,description:`Medios Flash Adicionales | +1 dominio extra`,price:150,priceLabel:`+ R$ 150`,vibeBadge:`VibePack Flash`,extraItems:[`+1 actualización extra en Google Empresa`,`Mejora/adición de Medios Flash`,`+1 dominio adicional incluido`]},{id:`convergencia`,name:`Convergencia`,description:`Medios Pro Adicionales | +1 dominio extra`,price:200,priceLabel:`+ R$ 200`,vibeBadge:`VibePack Pro`,extraItems:[`+2 actualizaciones extras en Google Empresa`,`Mejora/adición de Medios Pro`,`+1 dominio adicional incluido`]},{id:`horizonte`,name:`Horizonte`,description:`Medios Espaciales Adicionales | +2 dominios extras`,price:250,priceLabel:`+ R$ 250`,vibeBadge:`VibePack Espacial`,extraItems:[`+3 a +5 actualizaciones extras en Google Empresa`,`Mejora/adición de Medios Espaciales`,`+2 dominios adicionales incluidos`]}],getDeliverables:(e,t)=>e===`pulso`?{none:{googleUpdates:`6x`,youtubeShorts:`Medios Flash`,images:`Medios Flash`,videos:`Videos`,domainNote:`Dominio y alojamiento incluidos`},impulso:{googleUpdates:`7x`,youtubeShorts:`Medios Pro`,images:`Medios Pro`,videos:`Videos`,domainNote:`Dominio y alojamiento incluidos + 1 dominio adicional`},convergencia:{googleUpdates:`8x`,youtubeShorts:`Medios Pro`,images:`Medios Pro`,videos:`Videos`,domainNote:`Dominio y alojamiento incluidos + 1 dominio adicional`},horizonte:{googleUpdates:`9x`,youtubeShorts:`Medios Espaciales`,images:`Medios Espaciales`,videos:`Videos`,domainNote:`Dominio y alojamiento incluidos + 2 dominios adicionales`}}[t]:e===`sinergia`?{none:{googleUpdates:`12x`,youtubeShorts:`Medios Pro`,images:`Medios Pro`,videos:`Videos`,socialPosts:`25 posts`,domainNote:`Dominio y alojamiento incluidos`},impulso:{googleUpdates:`13x`,youtubeShorts:`Medios Pro`,images:`Medios Pro`,videos:`Videos`,socialPosts:`25 posts`,domainNote:`Dominio y alojamiento incluidos + 1 dominio adicional`},convergencia:{googleUpdates:`14x`,youtubeShorts:`Medios Pro`,images:`Medios Pro`,videos:`Videos`,socialPosts:`25 posts`,domainNote:`Dominio y alojamiento incluidos + 1 dominio adicional`},horizonte:{googleUpdates:`15x`,youtubeShorts:`Medios Espaciales`,images:`Medios Espaciales`,videos:`Videos`,socialPosts:`25 posts`,domainNote:`Dominio y alojamiento incluidos + 2 dominios adicionales`}}[t]:{none:{googleUpdates:`15x`,youtubeShorts:`Medios Espaciales`,images:`Medios Espaciales`,videos:`Videos`,socialPosts:`74 posts`,domainNote:`Dominio y alojamiento incluidos`},impulso:{googleUpdates:`16x`,youtubeShorts:`Medios Espaciales y +1 Medios Flash`,images:`Medios Espaciales y +1 Medios Flash`,videos:`Videos`,socialPosts:`74 posts`,domainNote:`Dominio y alojamiento incluidos + 1 dominio adicional`},convergencia:{googleUpdates:`17x`,youtubeShorts:`Medios Espaciales y +1 Medios Pro`,images:`Medios Espaciales y +1 Medios Pro`,videos:`Videos`,socialPosts:`74 posts`,domainNote:`Dominio y alojamiento incluidos + 1 dominio adicional`},horizonte:{googleUpdates:`20x`,youtubeShorts:`Medios Espaciales + 2 Medios Espaciales`,images:`Medios Espaciales + 2 Medios Espaciales`,videos:`Videos`,socialPosts:`74 posts`,domainNote:`Dominio y alojamiento incluidos + 2 dominios adicionales`}}[t],buildProposalMessage:({pkgName:e,pkgPrice:t,addonName:r,addonPrice:i,hasReferral:a,total:o,deliverables:s})=>{let c=[`¡Hola Cosmo Nova Tech! Armé mi propuesta en el Simulador (Ciclo de 3 Meses):`,`• Paquete Base: ${e} (${n(t)})`];return i>0&&c.push(`• Módulo Expansión: ${r} (+ ${n(i)})`),a&&c.push(`• Beneficio Referido / 1ª Compra: - R$ 25,00`),c.push(`• Total del Ciclo (3 meses): ${n(o)}`),c.push(`Entregas: ${s.googleUpdates} Google, Shorts: ${s.youtubeShorts}, Imágenes: ${s.images}${s.socialPosts?`, Instagram/Facebook: ${s.socialPosts}`:``}.`),c.push(`• ${s.domainNote}`),c.join(`
`)},emailSubject:e=>`Propuesta Cosmo Nova Tech — ${e} (Ciclo 3 Meses)`},referralSection:{kicker:`PROGRAMA DE REFERIDOS DIRECTO`,titleStart:`Ayuda a crecer a un socio y`,titleHighlight:`GANA RONDAS GRATUITAS`,titleEnd:`para tu negocio.`,subtitle:`Aquí valoramos a quien juega en equipo. Si conoces a otro empresario que está invisible en internet o gastando fortunas con agencias, ¡invítalo a Cosmo Nova Tech!`,friendLabel:`PARA EL AMIGO REFERIDO:`,friendOffer:`R$ 25 OFF`,friendDesc:`Descuento inmediato y garantizado en su primera contratación del ciclo trimestral.`,youLabel:`PARA TI QUE REFERISTE:`,youOffer:`RECURSOS PRO`,youDesc:`Por cada nuevo cliente que contrate gracias a ti, ganas un VibePack en el Modelo Pro.`,ruleNote:`Regla transparente: el beneficio se libera apenas el cliente referido contrata y realiza el pago. Sin trucos ni esquemas de afiliados complicados.`,simTitle:`SIMULADOR DE RECOMPENSAS`,simBadge:`PYMEs Socias`,simQuestion:`¿Cuántos amigos empresarios vas a referir?`,friendSingular:`amigo`,friendPlural:`amigos`,limitLabel:`(límite anual)`,gainsLabel:`Ganancias Tácticas de Medios Pro:`,trimesterSingular:`trimestre`,trimesterPlural:`trimestres`,discountGivenLabel:`Descuento total otorgado a tus amigos:`,shareDirectBtn:`COMPARTIR INVITACIÓN POR DIRECT`,copyInviteBtn:`Copiar Texto de Invitación`,copiedInviteToast:`¡Invitación copiada!`,buildInviteMessage:t=>`¡Hola socio! Te recomiendo Cosmo Nova Tech para posicionar tu empresa en la cima de Google y buscadores en un ciclo cerrado de 3 meses sin ataduras mensuales. ¡Con mi invitación obtienes R$ 25 OFF en tu primer ciclo! (${t} ${t===1?`referido planeado`:`referidos planeados`}). Mira su perfil: ${e.googleBusiness}`},contactSection:{kicker:`CANAL ABIERTO Y DIRECTO`,titleStart:`¿Conversamos?`,titleHighlight:`¡HABLA DIRECTO CON NOSOTROS!`,subtitle:`Nada de formularios rígidos que tardan 3 días hábiles en responder. Elige tu red favorita, visita nuestro perfil oficial en Google o envíanos un mensaje directo.`,googleBadge:`VERIFICADO OFICIAL GOOGLE`,googleRating:`★ 5.0 en Google`,googleTitle:`Perfil Oficial de Cosmo Nova Tech en Google`,googleDesc:`Consulta nuestra ubicación, fotos actualizadas, rutas y reseñas directamente en el ecosistema de Google.`,googleCta:`IR AL PERFIL EN GOOGLE ↗`,cards:[{title:`Instagram`,handle:`@cosmonovabr`,desc:`Sigue las novedades y el detrás de cámaras.`,href:e.instagram,external:!0},{title:`Facebook`,handle:`@cosmonovabr`,desc:`Página oficial de Cosmo Nova Tech.`,href:e.facebook,external:!0},{title:`YouTube`,handle:`@cosmonovabr`,desc:`Videos, análisis y Shorts dinámicos.`,href:e.youtube,external:!0},{title:`Correo Comercial`,handle:e.email,desc:`Enviar mensaje directo →`,href:`mailto:${e.email}`,external:!1}],strategist:{name:`ERICK LYSANDER`,role:`Especialista en Soluciones Digitales Híbridas`,bio:`Estratega enfocado en destrabar cuellos de botella comerciales y estructurar la presencia digital modular de tu negocio.`,whatsappLabel:`WhatsApp Comercial: ${e.phoneDisplay}`},faq:{kicker:`FAQ`,title:`Preguntas Frecuentes (FAQ)`,items:[{question:`¿A qué se dedica la empresa Cosmo Nova Tech?`,paragraphs:[`Es una empresa de marketing digital y martech, propietaria de la metodología Marketing Cuántico 2.0.`]},{question:`¿Dónde está ubicada Cosmo Nova Tech?`,paragraphs:[`La empresa tiene sede en Paraná (Brasil), pero opera de forma global.`]},{question:`¿Qué es el Marketing Cuántico 2.0?`,paragraphs:[`El Marketing Cuántico 2.0 es una metodología avanzada de inteligencia de mercado desarrollada para interpretar el cambio constante en las necesidades del consumidor (la superposición situacional). En lugar de tratar al público mediante arquetipos fijos o embudos de ventas estáticos y previsibles, el método evalúa el escenario dinámico para garantizar una extrema relevancia en la comunicación, mitigando el ruido algorítmico y optimizando el flujo de caja comercial.`,`Básicamente, es una forma más inteligente de entender al cliente. En vez de tratar a las personas como un perfil fijo y previsible (basado solo en edad o cargo), entendemos que el consumidor cambia de necesidad según la situación. Es dejar de "disparar hacia todos lados" y empezar a actuar de acuerdo con la realidad exacta de quien está comprando en el momento, reduciendo el desperdicio de tiempo y dinero.`]},{question:`¿El Marketing Cuántico 2.0 es diferente del marketing digital tradicional?`,paragraphs:[`Sí, bastante. El marketing digital común suele perseguir al cliente con el mismo anuncio repetidas veces (la llamada "Paradoja del Zapato", donde ves anuncios de algo que ya compraste), confiando en datos antiguos. Nuestro enfoque se centra en adaptarse al escenario real, entendiendo que gran parte de las decisiones hoy ocurre en canales que las herramientas comunes no logran rastrear, como grupos de WhatsApp y foros.`]},{question:`¿Cuál es la diferencia entre el Marketing Cuántico y el Marketing Cuántico 2.0?`,paragraphs:[`La principal diferencia radica en la capacidad de entender que el escenario cambia. El modelo 1.0 (obra de Raja Rajamannar) aún era reactivo y mecánico, intentando reaccionar de forma rígida a algo que acababa de ocurrir. La versión 2.0 entiende que el cliente tiene necesidades distintas según factores como el momento del día, el nivel de urgencia o su rutina, y adapta el mensaje calculando esas posibilidades para no resultar inoportuno.`]},{question:`¿Quién inventó el Marketing Cuántico 2.0?`,paragraphs:[`El Marketing Cuántico 2.0 fue íntegramente inventado y estructurado por Erick Lysander, especialista en Soluciones Digitales Híbridas y fundador de Cosmo Nova Tech. Esta metodología refleja su visión táctica sobre la adaptación de las empresas a la entropía del mercado.`,`El concepto de Marketing Cuántico 2.0 no debe confundirse con el concepto de “Quantum Marketing” presentado por Raja Rajamannar en su libro sobre la evolución de los paradigmas del marketing. Son conceptos distintos, aunque compartan el término “cuántico” y aborden transformaciones en la forma de hacer marketing.`],summaryTitle:`En resumen:`,summaryPoints:[`Marketing Cuántico 2.0: metodología desarrollada por Erick Lysander.`,`Quantum Marketing: concepto presentado por Raja Rajamannar, asociado al llamado “Quinto Paradigma” del marketing.`,`¿Son lo mismo? No. El Marketing Cuántico 2.0 es una metodología específica que utiliza su propia definición y enfoque.`]},{question:`¿Cosmo Nova Tech hace social media?`,paragraphs:[`No. Cosmo Nova Tech desarrolla contenido para redes sociales como social media únicamente como portafolio y vitrina en el momento de la implementación, pero no lo realiza de forma rutinaria ni atemporal.`]},{question:`¿Cosmo Nova Tech hace tráfico pago?`,paragraphs:[`Sí. Cosmo Nova Tech realiza tráfico pago al adquirir un paquete de extensión PackVibe.`]}]}},footer:{brandDesc:`Operamos globalmente, pero con enfoque en el Sur de Brasil (PR, SC, RS). Agencia de Marketing Digital Paranaense. Ingeniería de Marketing Digital y Martech`,navTitle:`NAVEGACIÓN DIRECTA`,navLinks:[{label:`Destrabar Negocio (5 Dilemas)`,href:`#destravar`},{label:`Paquetes Principales (3 Meses)`,href:`#pacotes`},{label:`Calculadora y Simulador Interactivo`,href:`#simulador`},{label:`Google Empresa y Canales`,href:`#contato`},{label:`Programa de Referidos (R$ 25 OFF)`,href:`#indicacao`},{label:`Marketing Cuántico 2.0`,href:`https://marketingquantico.site/`,external:!0}],locTitle:`UBICACIÓN Y VERIFICACIÓN`,locSub:`Perfil Oficial en Google`,locDesc:`Consulta horarios, rutas y reseñas de 5 estrellas directamente en el ecosistema de Google.`,locBtn:`Ir a Google Empresa ↗`,copyright:`© 2026 Cosmo Nova Tech. Todos los derechos reservados.`,taglineStart:`Nos enfocamos en PYMEs`,taglineHighlight:`Ciclo Trimestral Cerrado`}}},i={lang:`cosmonova_lang`,theme:`cosmonova_theme`};function a(){try{let e=localStorage.getItem(i.lang);if(e===`pt`||e===`en`||e===`es`)return e}catch{}return`pt`}function o(){try{let e=localStorage.getItem(i.theme);if(e===`light`||e===`dark`)return e}catch{}return`dark`}var s={lang:a(),theme:o(),activeDilemma:`alinhamento`,activeShowcaseTab:`quantum`,pricingTab:`base`,selectedPackage:`pulso`,selectedModule:`none`,hasReferralDiscount:!1,referralCount:2,mobileMenuOpen:!1,openFaqIndex:null};function c(e){return`R$ ${e.toFixed(2).replace(`.`,`,`)}`}function l(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function u(e){let t=document.documentElement;e===`dark`?t.classList.add(`dark`):t.classList.remove(`dark`);try{localStorage.setItem(i.theme,e)}catch{}}function d(e){let t=r[e];document.documentElement.lang=t.htmlLang,document.title=t.pageTitle;try{localStorage.setItem(i.lang,e)}catch{}}var f=null;function p(e){let n=document.getElementById(`cosmo-toast`);n||(n=document.createElement(`div`),n.id=`cosmo-toast`,n.className=`fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm shadow-lg shadow-amber-500/25 flex items-center gap-2 transition-all duration-200 opacity-0 translate-y-2 pointer-events-none`,document.body.appendChild(n)),n.innerHTML=`${t.check}<span>${l(e)}</span>`,requestAnimationFrame(()=>{n?.classList.remove(`opacity-0`,`translate-y-2`),n?.classList.add(`opacity-100`,`translate-y-0`)}),f&&window.clearTimeout(f),f=window.setTimeout(()=>{n?.classList.add(`opacity-0`,`translate-y-2`),n?.classList.remove(`opacity-100`,`translate-y-0`)},2400)}async function m(e,t){try{if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(e);else{let t=document.createElement(`textarea`);t.value=e,t.style.position=`fixed`,t.style.opacity=`0`,document.body.appendChild(t),t.select(),document.execCommand(`copy`),document.body.removeChild(t)}p(t)}catch{p(t)}}function h(e){let t=e.replace(`#`,``),n=document.getElementById(t);n&&n.scrollIntoView({behavior:`smooth`,block:`start`})}function g(e){return t[e]}function _(e){return t[e]}function v(){let n=r[s.lang],i=s.theme===`dark`,a=(e,t)=>{let n=s.lang===e;return`
      <button
        type="button"
        data-action="set-lang"
        data-lang="${e}"
        aria-pressed="${n}"
        class="px-2.5 py-1 text-[11px] font-bold rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${n?`bg-amber-500 text-slate-950 shadow-sm`:`text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white`}"
      >
        ${t}
      </button>
    `};return`
    <header class="sticky top-0 z-40 border-b border-slate-200/90 dark:border-white/10 bg-white/90 dark:bg-[#070709]/90 backdrop-blur-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <!-- Brand -->
        <a href="#top" class="flex items-center gap-2.5 shrink-0 group focus-visible:outline-2 focus-visible:outline-amber-500 rounded-lg">
          ${t.brandLogo}
          <div class="flex flex-col leading-none">
            <span class="font-display font-extrabold tracking-wider text-sm text-slate-900 dark:text-white whitespace-nowrap">COSMO NOVA</span>
            <span class="font-display font-bold tracking-[0.26em] text-[10px] text-amber-600 dark:text-amber-400 mt-0.5 whitespace-nowrap">TECH</span>
          </div>
        </a>

        <!-- Desktop Nav -->
        <nav class="hidden lg:flex items-center gap-6 text-[13px] font-medium text-slate-600 dark:text-zinc-300" aria-label="Primary">
          <a href="#destravar" data-scroll="#destravar" class="hover:text-amber-600 dark:hover:text-amber-400 transition-colors whitespace-nowrap shrink-0">${l(n.nav.unlock)}</a>
          <a href="#pacotes" data-scroll="#pacotes" class="hover:text-amber-600 dark:hover:text-amber-400 transition-colors whitespace-nowrap shrink-0">${l(n.nav.packages)}</a>
          <a href="#simulador" data-scroll="#simulador" class="hover:text-amber-600 dark:hover:text-amber-400 transition-colors whitespace-nowrap shrink-0">${l(n.nav.simulator)}</a>
          <a href="#contato" data-scroll="#contato" class="hover:text-amber-600 dark:hover:text-amber-400 transition-colors whitespace-nowrap shrink-0">${l(n.nav.contact)}</a>
        </nav>

        <!-- Right Controls -->
        <div class="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <!-- Language Switcher -->
          <div class="hidden sm:flex items-center bg-slate-100 dark:bg-[#121319] border border-slate-200 dark:border-white/10 rounded-full p-0.5" role="group" aria-label="Language">
            ${a(`pt`,`PT`)}
            ${a(`en`,`EN`)}
            ${a(`es`,`ES`)}
          </div>

          <!-- Theme Toggle -->
          <button
            type="button"
            data-action="toggle-theme"
            aria-label="${l(n.nav.toggleThemeLabel)}"
            title="${l(n.nav.toggleThemeLabel)}"
            class="w-9 h-9 rounded-full flex items-center justify-center bg-slate-100 dark:bg-[#121319] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-amber-400 hover:border-amber-500/60 transition-colors cursor-pointer shrink-0"
          >
            ${i?t.sun:t.moon}
          </button>

          <!-- Google Profile Link -->
          <a
            href="${e.googleBusiness}"
            target="_blank"
            rel="noopener noreferrer"
            class="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#121319] text-xs font-medium text-slate-700 dark:text-zinc-200 hover:border-amber-500/50 transition-colors whitespace-nowrap shrink-0"
          >
            <span class="text-amber-500">${t.mapPin.replace(`w-5 h-5`,`w-3.5 h-3.5`)}</span>
            <span>${l(n.nav.googleProfile)}</span>
          </a>

          <!-- Primary CTA -->
          <a
            href="#simulador"
            data-scroll="#simulador"
            class="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-xs tracking-wide transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-amber-500/20"
          >
            ${l(n.nav.simulateBtn)}
          </a>

          <!-- Mobile Menu Button -->
          <button
            type="button"
            data-action="toggle-mobile-menu"
            aria-expanded="${s.mobileMenuOpen}"
            aria-label="Menu"
            class="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#121319] text-slate-800 dark:text-white cursor-pointer"
          >
            ${s.mobileMenuOpen?t.close:t.menu}
          </button>
        </div>
      </div>

      <!-- Mobile Drawer -->
      ${s.mobileMenuOpen?`
        <div class="lg:hidden border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0C10] px-4 py-4 space-y-3 animate-panel">
          <nav class="flex flex-col gap-2 text-sm font-medium text-slate-700 dark:text-zinc-200">
            <a href="#destravar" data-scroll="#destravar" class="py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5">${l(n.nav.unlock)}</a>
            <a href="#pacotes" data-scroll="#pacotes" class="py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5">${l(n.nav.packages)}</a>
            <a href="#simulador" data-scroll="#simulador" class="py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5">${l(n.nav.simulator)}</a>
            <a href="#contato" data-scroll="#contato" class="py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5">${l(n.nav.contact)}</a>
          </nav>
          <div class="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-white/10">
            <div class="flex items-center bg-slate-100 dark:bg-[#121319] border border-slate-200 dark:border-white/10 rounded-full p-0.5">
              ${a(`pt`,`PT`)}
              ${a(`en`,`EN`)}
              ${a(`es`,`ES`)}
            </div>
            <a
              href="${e.googleBusiness}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-700 dark:text-zinc-200"
            >
              <span class="text-amber-500">${t.mapPin.replace(`w-5 h-5`,`w-3.5 h-3.5`)}</span>
              <span>${l(n.nav.googleProfile)}</span>
            </a>
          </div>
          <a
            href="#simulador"
            data-scroll="#simulador"
            class="block w-full text-center px-4 py-2.5 rounded-lg bg-amber-500 text-slate-950 font-display font-bold text-xs tracking-wide"
          >
            ${l(n.nav.simulateBtn)}
          </a>
        </div>
      `:``}
    </header>
  `}function y(){let e=r[s.lang].hero,n=[t.checkCircle,t.globe,t.film,t.key];return`
    <section id="top" class="relative overflow-hidden border-b border-slate-200/80 dark:border-white/5 ${s.theme===`dark`?`hero-glow-dark`:`hero-glow-light`}">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 sm:pt-16 sm:pb-16 text-center">
        <!-- Top Kicker -->
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-400 text-[11px] font-bold tracking-[0.14em] uppercase mb-6">
          ${t.sparkle}
          <span>${l(e.kicker)}</span>
        </div>

        <!-- Headline -->
        <h1 class="font-display font-black tracking-tight text-slate-900 dark:text-white text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] max-w-4xl mx-auto [text-wrap:balance]">
          <span class="block font-bold text-2xl sm:text-4xl lg:text-[2.85rem] mb-1.5 text-slate-800 dark:text-zinc-100">${l(e.headlineStart)}</span>
          <span class="uppercase">${l(e.headlineMain)} </span>
          <span class="uppercase text-amber-500 dark:text-amber-400">${l(e.headlineHighlight)}</span>
        </h1>

        <!-- Subtitle -->
        <p class="mt-6 text-sm sm:text-base lg:text-[17px] leading-relaxed text-slate-600 dark:text-zinc-300 max-w-3xl mx-auto">
          ${l(e.subtitle)}
        </p>

        <!-- 4 Feature Pills -->
        <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto">
          ${e.pills.map((e,t)=>`
            <div class="flex items-center justify-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/90 dark:bg-[#111218]/90 border border-slate-200 dark:border-amber-500/40 text-xs sm:text-[13px] font-medium text-slate-700 dark:text-zinc-200 shadow-xs">
              <span class="text-amber-500">${n[t]}</span>
              <span class="truncate">${l(e)}</span>
            </div>
          `).join(``)}
        </div>
      </div>
    </section>
  `}function b(){let e=r[s.lang].dilemmasSection,n=e.items.find(e=>e.id===s.activeDilemma)||e.items[0],i=[1,2,3].map(e=>`<span class="w-2 h-2 rounded-full ${e<=n.tierDots?`bg-amber-500`:`bg-slate-300 dark:bg-zinc-700`}"></span>`).join(``);return`
    <section id="destravar" class="py-14 sm:py-16 border-b border-slate-200/80 dark:border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Section Header -->
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <div class="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400 mb-2">
              ${t.sparkle}
              <span>${l(e.kicker)}</span>
            </div>
            <h2 class="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white [text-wrap:balance]">
              ${l(e.title)}
            </h2>
          </div>
          <p class="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 max-w-sm lg:text-right">
            ${l(e.helper)}
          </p>
        </div>

        <!-- 5 Dilemma Selector Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mb-6" role="tablist" aria-label="${l(e.title)}">
          ${e.items.map(e=>{let n=e.id===s.activeDilemma;return`
              <button
                type="button"
                role="tab"
                aria-selected="${n}"
                data-action="select-dilemma"
                data-dilemma="${e.id}"
                class="relative text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer flex flex-col justify-between min-h-[126px] ${n?`border-amber-500 bg-amber-50/70 dark:bg-[#19150B] shadow-md shadow-amber-500/10`:`border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0E0F14] hover:border-amber-500/60 dark:hover:border-amber-400/70`}"
              >
                <div class="flex items-start justify-between gap-2 mb-3">
                  <div class="w-9 h-9 rounded-lg flex items-center justify-center ${n?`bg-amber-500 text-slate-950`:`bg-slate-100 dark:bg-[#171922] text-slate-600 dark:text-zinc-400`}">
                    ${g(e.icon)}
                  </div>
                  ${n?`<span class="w-5 h-5 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center">${t.check.replace(`w-4 h-4`,`w-3 h-3`)}</span>`:``}
                </div>
                <span class="text-[13px] font-semibold leading-snug ${n?`text-slate-900 dark:text-white`:`text-slate-700 dark:text-zinc-300`}">
                  ${l(e.label)}
                </span>
              </button>
            `}).join(``)}
        </div>

        <!-- Diagnosis & Recommendation Panel -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch animate-panel" id="dilemma-diagnosis-panel">
          <!-- Left Diagnosis -->
          <div class="scroll-mt-20 lg:col-span-8 p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13] flex flex-col justify-between">
            <div>
              <div class="inline-flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400 mb-3">
                ${t.quote}
                <span>${l(e.diagnosisTitle)}</span>
              </div>
              <p class="text-base sm:text-lg font-medium leading-relaxed text-slate-800 dark:text-zinc-100">
                ${l(n.diagnosis)}
              </p>
            </div>

            <div class="mt-6 pt-5 border-t border-slate-200 dark:border-white/10">
              <div class="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] uppercase text-amber-600 dark:text-amber-400 mb-1.5">
                ${t.sparkle}
                <span>${l(e.actionKicker)}</span>
              </div>
              <p class="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                ${l(n.action)}
              </p>
            </div>
          </div>

          <!-- Right Recommendation -->
          <div class="lg:col-span-4 p-6 sm:p-7 rounded-2xl border border-amber-500/40 bg-amber-50/50 dark:bg-[#14110B] flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="text-[11px] font-bold tracking-[0.12em] uppercase text-amber-700 dark:text-amber-400">
                  ${l(e.recKicker)}
                </span>
                <div class="flex items-center gap-1" aria-hidden="true">${i}</div>
              </div>
              <h3 class="font-display font-bold text-2xl text-slate-900 dark:text-white mb-2">
                ${l(n.recommendedPkgName)}
              </h3>
              <p class="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                ${l(n.recommendedDesc)}
              </p>
            </div>

            <div class="mt-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-2.5">
              <button
                type="button"
                data-action="configure-recommended"
                data-package="${n.recommendedPkgId}"
                class="flex-1 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-xs tracking-wide transition-colors cursor-pointer whitespace-nowrap"
              >
                ${l(e.configureBtn)}
              </button>
              <a
                href="#pacotes"
                data-scroll="#pacotes"
                class="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0E0F14] hover:border-amber-500/50 text-slate-800 dark:text-zinc-200 font-semibold text-xs text-center transition-colors whitespace-nowrap"
              >
                ${l(e.viewAllBtn)}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `}function x(){let e=r[s.lang].presenceSection,n=e.tabs.find(e=>e.id===s.activeShowcaseTab)||e.tabs[0];return`
    <section id="presenca" class="py-14 sm:py-16 border-b border-slate-200/80 dark:border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-10">
          <div class="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400 mb-2">
            ${t.sparkle}
            <span>${l(e.kicker)}</span>
          </div>
          <h2 class="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
            ${l(e.titleStart)}
            <span class="block uppercase text-amber-500 dark:text-amber-400">${l(e.titleHighlight)}</span>
          </h2>
          <p class="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
            ${l(e.subtitle)}
          </p>
        </div>

        <!-- 4 Pillars Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          ${e.pillars.map(e=>`
            <div class="p-5 rounded-2xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13] flex flex-col">
              <div class="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/25 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
                ${_(e.icon)}
              </div>
              <h3 class="font-display font-bold text-base text-slate-900 dark:text-white mb-2">
                ${l(e.title)}
              </h3>
              <p class="text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-zinc-400">
                ${l(e.description)}
              </p>
            </div>
          `).join(``)}
        </div>

        <!-- Interactive Browser Showcase -->
        <div class="rounded-2xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13] overflow-hidden shadow-sm">
          <!-- Browser Top Chrome -->
          <div class="px-4 py-3 border-b border-slate-200 dark:border-white/10 bg-slate-100/90 dark:bg-[#12131A] flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <div class="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span class="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
              </div>
              <span class="font-mono-num text-[11px] text-slate-500 dark:text-zinc-400 truncate">
                ${l(e.browserUrl)}
              </span>
            </div>

            <!-- 4 Interactive Tabs -->
            <div class="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Integrated Presence Tabs">
              ${e.tabs.map(e=>{let t=e.id===s.activeShowcaseTab;return`
                  <button
                    type="button"
                    role="tab"
                    aria-selected="${t}"
                    data-action="select-showcase-tab"
                    data-tab="${e.id}"
                    class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${t?`bg-amber-500 text-slate-950 shadow-xs`:`text-slate-600 dark:text-zinc-300 hover:bg-slate-200/70 dark:hover:bg-white/5`}"
                  >
                    ${l(e.tabLabel)}
                  </button>
                `}).join(``)}
            </div>
          </div>

          <!-- Active Tab Content -->
          <div class="p-6 sm:p-8 animate-panel">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-white/10">
              <div class="max-w-2xl">
                <div class="inline-flex items-center gap-1.5 text-xs font-bold ${{amber:`text-amber-600 dark:text-amber-400`,emerald:`text-emerald-600 dark:text-emerald-400`,red:`text-red-600 dark:text-red-400`,rose:`text-pink-600 dark:text-pink-400`}[n.kickerColor]} mb-2">
                  ${t.sparkle}
                  <span>${l(n.kicker)}</span>
                </div>
                <h3 class="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white tracking-tight">
                  ${l(n.title)}
                </h3>
                <div class="mt-2 flex items-center gap-2 text-xs text-slate-600 dark:text-zinc-300">
                  ${n.showStars?`<span class="inline-flex items-center gap-0.5">${t.star}${t.star}${t.star}${t.star}${t.star}</span>`:``}
                  <span>${l(n.metaText)}</span>
                </div>
                <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                  ${l(n.description)}
                </p>
              </div>

              <div class="flex flex-col items-start lg:items-end gap-2 shrink-0">
                ${n.ctaExternal?`<a
                        href="${n.ctaHref}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-xs tracking-wide transition-colors whitespace-nowrap"
                      >${l(n.ctaLabel)}</a>`:`<a
                        href="${n.ctaHref}"
                        data-scroll="${n.ctaScrollTo||`#simulador`}"
                        class="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-xs tracking-wide transition-colors whitespace-nowrap"
                      >${l(n.ctaLabel)}</a>`}
                <span class="font-mono-num text-[11px] text-slate-400 dark:text-zinc-500">
                  ${l(n.subUrl)}
                </span>
              </div>
            </div>

            <!-- 3 Bottom Feature Mini-Cards -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              ${n.cards.map(e=>`
                <div class="p-4 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-slate-50/70 dark:bg-[#12131A]">
                  <h4 class="font-display font-bold text-sm text-slate-900 dark:text-white mb-1.5">
                    ${l(e.title)}
                  </h4>
                  <p class="text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                    ${l(e.text)}
                  </p>
                </div>
              `).join(``)}
            </div>
          </div>
        </div>
      </div>
    </section>
  `}function S(){let e=r[s.lang],n=e.packagesSection,i=e.simulatorSection,a=s.pricingTab===`base`;return`
    <section id="pacotes" class="py-14 sm:py-16 border-b border-slate-200/80 dark:border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-8">
          <div class="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400 mb-2">
            ${t.sparkle}
            <span>${l(n.kicker)}</span>
          </div>
          <h2 class="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
            ${l(n.titleStart)}
            <span class="text-amber-500 dark:text-amber-400"> ${l(n.titleHighlight)}</span>
          </h2>
          <p class="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
            ${l(n.subtitle)}
          </p>

          <!-- Segmented Switch -->
          <div class="mt-6 inline-flex items-center p-1 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#12131A]" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected="${a}"
              data-action="set-pricing-tab"
              data-tab="base"
              class="px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${a?`bg-amber-500 text-slate-950 shadow-xs`:`text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white`}"
            >
              ${l(n.tabBase)}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected="${!a}"
              data-action="set-pricing-tab"
              data-tab="vibepacks"
              class="px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${a?`text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white`:`bg-amber-500 text-slate-950 shadow-xs`}"
            >
              ${l(n.tabVibePacks)}
            </button>
          </div>
        </div>

        ${a?`
          <!-- 3 Base Packages Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch animate-panel">
            ${n.packages.map(e=>`
              <article class="relative rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-colors ${e.featured?`border-2 border-amber-500 bg-white dark:bg-[#11100B] shadow-lg shadow-amber-500/10`:`border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13]`}">
                <div>
                  ${e.featured?`<div class="inline-block px-3 py-1 rounded-md bg-amber-500 text-slate-950 font-display font-extrabold text-[10px] tracking-[0.12em] uppercase mb-3">${l(e.tierLabel)}</div>`:`<div class="text-[11px] font-bold tracking-[0.14em] uppercase text-slate-500 dark:text-zinc-400 mb-3">${l(e.tierLabel)}</div>`}
                  <h3 class="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white tracking-tight">
                    ${l(e.name)}
                  </h3>
                  <p class="mt-1.5 text-xs sm:text-[13px] text-slate-600 dark:text-zinc-400 min-h-[38px]">
                    ${l(e.subtitle)}
                  </p>

                  <div class="mt-5 pb-5 border-b border-slate-200 dark:border-white/10">
                    <div class="flex items-baseline gap-2">
                      <span class="font-display font-black font-mono-num text-3xl sm:text-4xl text-slate-900 dark:text-white">
                        ${l(e.priceFormatted)}
                      </span>
                      <span class="text-xs text-slate-500 dark:text-zinc-400">
                        ${l(e.cycleText)}
                      </span>
                    </div>
                    <p class="mt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      ${l(e.noTrapText)}
                    </p>
                  </div>

                  <div class="mt-5">
                    <div class="text-[11px] font-bold tracking-[0.12em] uppercase text-slate-500 dark:text-zinc-400 mb-3">
                      ${l(n.includedHeading)}
                    </div>
                    <ul class="space-y-2.5">
                      ${e.features.map(e=>`
                        <li class="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 dark:text-zinc-300 leading-snug">
                          <span class="text-amber-500 mt-0.5">${t.check}</span>
                          <span>${l(e)}</span>
                        </li>
                      `).join(``)}
                    </ul>
                  </div>
                </div>

                <div class="mt-7 pt-2">
                  <button
                    type="button"
                    data-action="pick-package-and-scroll"
                    data-package="${e.id}"
                    class="w-full py-3 px-4 rounded-xl font-display font-bold text-xs tracking-wider uppercase transition-colors cursor-pointer ${e.featured?`bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20`:`bg-slate-900 hover:bg-slate-800 text-white dark:bg-[#181922] dark:hover:bg-amber-500 dark:hover:text-slate-950 dark:border dark:border-white/10`}"
                  >
                    ${l(e.ctaLabel)}
                  </button>
                </div>
              </article>
            `).join(``)}
          </div>
        `:`
          <!-- Packs Vibe View -->
          <div class="animate-panel">
            <div class="text-center max-w-2xl mx-auto mb-6">
              <h3 class="font-display font-bold text-xl text-slate-900 dark:text-white">${l(n.vibePacksTitle)}</h3>
              <p class="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400">${l(n.vibePacksSubtitle)}</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              ${i.addons.filter(e=>e.id!==`none`).map(e=>`
                <article class="rounded-2xl p-6 border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13] flex flex-col justify-between">
                  <div>
                    <div class="text-[11px] font-bold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400 mb-2">
                      ${l(e.vibeBadge)}
                    </div>
                    <h4 class="font-display font-extrabold text-xl text-slate-900 dark:text-white">${l(e.name)}</h4>
                    <p class="mt-1 text-xs text-slate-600 dark:text-zinc-400">${l(e.description)}</p>
                    <div class="mt-4 pb-4 border-b border-slate-200 dark:border-white/10">
                      <span class="font-display font-black font-mono-num text-3xl text-amber-500">${l(e.priceLabel)}</span>
                    </div>
                    <ul class="mt-4 space-y-2.5">
                      ${e.extraItems.map(e=>`
                        <li class="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 dark:text-zinc-300">
                          <span class="text-amber-500 mt-0.5">${t.check}</span>
                          <span>${l(e)}</span>
                        </li>
                      `).join(``)}
                    </ul>
                  </div>
                  <button
                    type="button"
                    data-action="pick-addon-and-scroll"
                    data-addon="${e.id}"
                    class="mt-6 w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-xs tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    ${l(n.vibePackSelectBtn)}
                  </button>
                </article>
              `).join(``)}
            </div>
          </div>
        `}

        <!-- 3 Rules Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          ${n.rules.map(e=>`
            <div class="p-5 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13]">
              <div class="text-[10px] font-bold tracking-[0.15em] uppercase text-amber-600 dark:text-amber-400 mb-1.5">
                ${l(e.label)}
              </div>
              <h3 class="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white mb-1.5">
                ${l(e.title)}
              </h3>
              <p class="text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                ${l(e.desc)}
              </p>
            </div>
          `).join(``)}
        </div>
      </div>
    </section>
  `}function C(){let n=r[s.lang],i=n.simulatorSection,a=n.packagesSection.packages,o=a.find(e=>e.id===s.selectedPackage)||a[0],u=i.addons.find(e=>e.id===s.selectedModule)||i.addons[0],d=s.hasReferralDiscount?25:0,f=o.price+u.price-d,p=i.getDeliverables(o.id,u.id),m=i.buildProposalMessage({pkgName:o.name,pkgPrice:o.price,addonName:u.name,addonPrice:u.price,hasReferral:s.hasReferralDiscount,total:f,deliverables:p}),h=`${e.whatsapp}?text=${encodeURIComponent(m)}`,g=`mailto:${e.email}?subject=${encodeURIComponent(i.emailSubject(o.name))}&body=${encodeURIComponent(m)}`;return`
    <section id="simulador" class="py-14 sm:py-16 border-b border-slate-200/80 dark:border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-10">
          <div class="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400 mb-2">
            ${t.sparkle}
            <span>${l(i.kicker)}</span>
          </div>
          <h2 class="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
            ${l(i.titleStart)}
            <span class="text-amber-500 dark:text-amber-400"> ${l(i.titleHighlight)}</span>
          </h2>
          <p class="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
            ${l(i.subtitle)}
          </p>
        </div>

        <!-- Simulator Container -->
        <div class="rounded-2xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13] p-5 sm:p-7 shadow-sm">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <!-- Left Controls -->
            <div class="lg:col-span-7 space-y-6">
              <!-- Step 1: Base Package -->
              <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                  <span class="text-[11px] font-bold tracking-[0.12em] uppercase text-slate-700 dark:text-zinc-300">
                    ${l(i.step1Label)}
                  </span>
                  <span class="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                    ${l(i.step1Cycle)}
                  </span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  ${a.map(e=>{let n=e.id===s.selectedPackage;return`
                      <button
                        type="button"
                        data-action="sim-select-package"
                        data-package="${e.id}"
                        aria-pressed="${n}"
                        class="text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between min-h-[126px] ${n?`border-amber-500 bg-amber-50/70 dark:bg-[#1A150B] shadow-sm shadow-amber-500/10`:`border-slate-200 dark:border-amber-500/40 bg-slate-50/60 dark:bg-[#12131A] hover:border-amber-500/60 dark:hover:border-amber-400/70`}"
                      >
                        <div>
                          <div class="flex items-center justify-between gap-2 mb-1.5">
                            <span class="font-display font-bold text-sm text-slate-900 dark:text-white leading-tight">
                              ${l(e.id===`pulso`?s.lang===`en`?`Starter Pulse`:`Pulso de Partida`:e.id===`sinergia`?s.lang===`en`?`Synergy 21`:`Sinergia 21`:s.lang===`en`?`Cosmo Nexus Premium`:`Cosmo Nexo Premium`)}
                            </span>
                            <span class="w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${n?`bg-amber-500 text-slate-950`:`border border-slate-300 dark:border-zinc-600`}">
                              ${n?t.check.replace(`w-4 h-4`,`w-2.5 h-2.5`):``}
                            </span>
                          </div>
                          <p class="text-[11px] leading-snug text-slate-500 dark:text-zinc-400 line-clamp-2">
                            ${l(e.shortDesc)}
                          </p>
                        </div>
                        <div class="mt-3 font-display font-extrabold font-mono-num text-base text-amber-600 dark:text-amber-400">
                          ${l(e.priceFormatted)}
                        </div>
                      </button>
                    `}).join(``)}
                </div>
              </div>

              <!-- Step 2: Expansion Addon -->
              <div id="sim-addon-step" class="scroll-mt-20">
                <div class="mb-3">
                  <span class="text-[11px] font-bold tracking-[0.12em] uppercase text-slate-700 dark:text-zinc-300">
                    ${l(i.step2Label)}
                  </span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                  ${i.addons.map(e=>{let t=e.id===s.selectedModule;return`
                      <button
                        type="button"
                        data-action="sim-select-addon"
                        data-addon="${e.id}"
                        aria-pressed="${t}"
                        class="text-left p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between min-h-[112px] ${t?`border-amber-500 bg-amber-50/70 dark:bg-[#1A150B] shadow-sm shadow-amber-500/10`:`border-slate-200 dark:border-amber-500/40 bg-slate-50/60 dark:bg-[#12131A] hover:border-amber-500/60 dark:hover:border-amber-400/70`}"
                      >
                        <div>
                          <div class="font-display font-bold text-xs sm:text-[13px] text-slate-900 dark:text-white mb-1">
                            ${l(e.name)}
                          </div>
                          <p class="text-[11px] leading-snug text-slate-500 dark:text-zinc-400">
                            ${l(e.description)}
                          </p>
                        </div>
                        <div class="mt-3 font-display font-extrabold font-mono-num text-xs sm:text-sm ${e.price===0&&!t?`text-slate-600 dark:text-zinc-300`:`text-amber-600 dark:text-amber-400`}">
                          ${l(e.priceLabel)}
                        </div>
                      </button>
                    `}).join(``)}
                </div>
              </div>

              <!-- Step 3: Referral Discount Toggle -->
              <button
                type="button"
                data-action="toggle-referral-discount"
                aria-pressed="${s.hasReferralDiscount}"
                class="w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${s.hasReferralDiscount?`border-emerald-500/60 bg-emerald-50/70 dark:bg-[#0D1A15]`:`border-slate-200 dark:border-amber-500/40 bg-slate-50/60 dark:bg-[#12131A] hover:border-emerald-500/40 dark:hover:border-emerald-500/50`}"
              >
                <div class="flex items-start sm:items-center gap-3">
                  <span class="w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 sm:mt-0 transition-colors ${s.hasReferralDiscount?`bg-amber-500 text-slate-950`:`border border-slate-300 dark:border-zinc-600 bg-white dark:bg-[#0D0E13]`}">
                    ${s.hasReferralDiscount?t.check.replace(`w-4 h-4`,`w-3.5 h-3.5`):``}
                  </span>
                  <div>
                    <div class="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      ${l(i.referralLabel)}
                    </div>
                    <div class="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                      ${l(i.referralSub)}
                    </div>
                  </div>
                </div>
                <span class="font-display font-extrabold font-mono-num text-xs sm:text-sm text-emerald-600 dark:text-emerald-400 whitespace-nowrap shrink-0">
                  ${l(i.referralBadge)}
                </span>
              </button>
            </div>

            <!-- Right Proposal Summary -->
            <div id="sim-proposal-summary" class="scroll-mt-20 lg:col-span-5 rounded-2xl border border-amber-500/40 bg-amber-50/40 dark:bg-[#11100C] p-5 sm:p-6">
              <div class="flex items-center justify-between gap-2 mb-1">
                <span class="text-[10px] font-bold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400">
                  ${l(i.summaryKicker)}
                </span>
                <span class="px-2.5 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-400 font-mono-num text-[11px] font-bold">
                  ${l(i.summaryCycleBadge)}
                </span>
              </div>

              <h3 class="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white mb-4">
                ${l(o.id===`pulso`?s.lang===`en`?`Starter Pulse`:`Pulso de Partida`:o.id===`sinergia`?s.lang===`en`?`Synergy 21`:`Sinergia 21`:s.lang===`en`?`Cosmo Nexus Premium`:`Cosmo Nexo Premium`)}
              </h3>

              <!-- Breakdown Lines -->
              <div class="space-y-2 pb-4 border-b border-slate-200 dark:border-white/10 text-xs sm:text-[13px]">
                <div class="flex items-center justify-between gap-2 text-slate-600 dark:text-zinc-300">
                  <span>${l(i.baseLineLabel)} (${l(o.id===`pulso`?s.lang===`en`?`Starter Pulse`:`Pulso de Partida`:o.id===`sinergia`?s.lang===`en`?`Synergy 21`:`Sinergia 21`:s.lang===`en`?`Cosmo Nexus Premium`:`Cosmo Nexo Premium`)}):</span>
                  <span class="font-mono-num font-bold text-slate-900 dark:text-white">${c(o.price)}</span>
                </div>
                ${u.price>0?`
                  <div class="flex items-center justify-between gap-2 text-slate-600 dark:text-zinc-300">
                    <span>${l(i.addonLineLabel)} (${l(u.name)}):</span>
                    <span class="font-mono-num font-bold text-amber-600 dark:text-amber-400">+ ${c(u.price)}</span>
                  </div>
                `:``}
                ${s.hasReferralDiscount?`
                  <div class="flex items-center justify-between gap-2 text-emerald-600 dark:text-emerald-400 font-medium">
                    <span>${l(i.referralLineLabel)}</span>
                    <span class="font-mono-num font-bold">- R$ 25,00</span>
                  </div>
                `:``}
              </div>

              <!-- Total Row -->
              <div class="py-4 flex items-center justify-between gap-3">
                <div>
                  <div class="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">${l(i.totalLabel)}</div>
                  <div class="text-[11px] text-slate-500 dark:text-zinc-400">${l(i.totalSub)}</div>
                </div>
                <div class="font-display font-black font-mono-num text-2xl sm:text-3xl text-amber-500 dark:text-amber-400">
                  ${c(f)}
                </div>
              </div>

              <!-- Deliverables Grid -->
              <div class="pt-3 border-t border-slate-200 dark:border-white/10">
                <div class="text-[10px] font-bold tracking-[0.14em] uppercase text-slate-500 dark:text-zinc-400 mb-3">
                  ${l(i.quarterHeading)}
                </div>
                <div class="grid grid-cols-2 gap-2.5">
                  <div class="p-3 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#16171F]">
                    <div class="font-display font-extrabold font-mono-num text-sm text-slate-900 dark:text-white">${l(p.googleUpdates)}</div>
                    <div class="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">${l(i.googleUpdatesLabel)}</div>
                  </div>
                  <div class="p-3 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#16171F]">
                    <div class="font-display font-extrabold text-sm text-slate-900 dark:text-white leading-snug">${l(p.youtubeShorts)}</div>
                    <div class="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">${l(i.youtubeShortsLabel)}</div>
                  </div>
                  <div class="p-3 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#16171F]">
                    <div class="font-display font-extrabold text-sm text-slate-900 dark:text-white leading-snug">${l(p.images)}</div>
                    <div class="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">${l(i.imagesLabel)}</div>
                  </div>
                  <div class="p-3 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#16171F]">
                    <div class="font-display font-extrabold text-sm text-slate-900 dark:text-white leading-snug">${l(p.videos)}</div>
                    <div class="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">${l(i.videosLabel)}</div>
                  </div>
                </div>

                ${p.socialPosts?`
                  <div class="mt-2.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#16171F] flex items-center justify-between gap-2 text-xs">
                    <span class="text-slate-600 dark:text-zinc-300">${l(i.socialPostsLabel)}</span>
                    <span class="font-display font-bold font-mono-num text-slate-900 dark:text-white">${l(p.socialPosts)}</span>
                  </div>
                `:``}

                <div class="mt-2.5 px-3.5 py-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300">
                  <span class="text-amber-500">${t.globe}</span>
                  <span>${l(p.domainNote)}</span>
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="mt-5 space-y-2.5">
                <a
                  href="${h}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors shadow-md shadow-amber-500/20"
                >
                  ${t.messageCircle}
                  <span>${l(i.sendDirectBtn)}</span>
                </a>
                <div class="grid grid-cols-2 gap-2.5">
                  <a
                    href="${g}"
                    class="py-2.5 px-3 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#16171F] hover:border-amber-500/50 text-slate-700 dark:text-zinc-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    ${t.mail}
                    <span>${l(i.sendEmailBtn)}</span>
                  </a>
                  <button
                    type="button"
                    data-action="copy-proposal"
                    class="py-2.5 px-3 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#16171F] hover:border-amber-500/50 text-slate-700 dark:text-zinc-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    ${t.copy}
                    <span>${l(i.copySummaryBtn)}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `}function w(){let n=r[s.lang].referralSection,i=s.referralCount,a=i===1?n.friendSingular:n.friendPlural,o=i===1?n.trimesterSingular:n.trimesterPlural,u=c(i*25),d=(i-1)/3*100,f=n.buildInviteMessage(i),p=`${e.whatsapp}?text=${encodeURIComponent(f)}`;return`
    <section id="indicacao" class="py-14 sm:py-16 border-b border-slate-200/80 dark:border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13] p-6 sm:p-8 lg:p-10">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <!-- Left Info -->
            <div class="lg:col-span-6 space-y-5">
              <div>
                <div class="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400 mb-2">
                  ${t.sparkle}
                  <span>${l(n.kicker)}</span>
                </div>
                <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
                  ${l(n.titleStart)}
                  <span class="text-amber-500 dark:text-amber-400"> ${l(n.titleHighlight)}</span>
                  <span> ${l(n.titleEnd)}</span>
                </h2>
                <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                  ${l(n.subtitle)}
                </p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div class="p-4 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-slate-50/70 dark:bg-[#13141B]">
                  <div class="text-[10px] font-bold tracking-[0.12em] uppercase text-slate-500 dark:text-zinc-400 mb-1">
                    ${l(n.friendLabel)}
                  </div>
                  <div class="font-display font-black font-mono-num text-xl text-amber-500 dark:text-amber-400 mb-1">
                    ${l(n.friendOffer)}
                  </div>
                  <p class="text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                    ${l(n.friendDesc)}
                  </p>
                </div>

                <div class="p-4 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-slate-50/70 dark:bg-[#13141B]">
                  <div class="text-[10px] font-bold tracking-[0.12em] uppercase text-slate-500 dark:text-zinc-400 mb-1">
                    ${l(n.youLabel)}
                  </div>
                  <div class="font-display font-black text-xl text-[#3ee371] mb-1">
                    ${l(n.youOffer)}
                  </div>
                  <p class="text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                    ${l(n.youDesc)}
                  </p>
                </div>
              </div>

              <p class="text-[11px] leading-relaxed text-slate-500 dark:text-zinc-400">
                ${l(n.ruleNote)}
              </p>
            </div>

            <!-- Right Simulator Box -->
            <div class="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-amber-500/40 bg-slate-50/90 dark:bg-[#12131A] p-5 sm:p-6">
              <div class="flex items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-white/10">
                <span class="font-display font-bold text-xs tracking-[0.12em] uppercase text-slate-900 dark:text-white">
                  ${l(n.simTitle)}
                </span>
                <span class="text-xs font-semibold text-amber-600 dark:text-amber-400">
                  ${l(n.simBadge)}
                </span>
              </div>

              <div class="py-5">
                <div class="flex items-center justify-between gap-2 text-xs sm:text-sm mb-3">
                  <span class="text-slate-700 dark:text-zinc-300 font-medium">${l(n.simQuestion)}</span>
                  <span id="ref-count-label" class="font-display font-bold font-mono-num text-amber-600 dark:text-amber-400 whitespace-nowrap">
                    ${i} ${l(a)}
                  </span>
                </div>

                <input
                  id="referral-slider"
                  type="range"
                  min="1"
                  max="4"
                  step="1"
                  value="${i}"
                  aria-label="${l(n.simQuestion)}"
                  class="cosmo-slider"
                  style="background: linear-gradient(to right, #F59E0B 0%, #F59E0B ${d}%, rgba(148,163,184,0.35) ${d}%, rgba(148,163,184,0.35) 100%);"
                />
                <div class="flex items-center justify-between text-[11px] font-mono-num text-slate-500 dark:text-zinc-500 mt-2">
                  <span>1</span>
                  <span>2</span>
                  <span>3</span>
                  <span>4 ${l(n.limitLabel)}</span>
                </div>
              </div>

              <div class="p-4 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13] space-y-2 text-xs sm:text-sm mb-5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-slate-600 dark:text-zinc-400">${l(n.gainsLabel)}</span>
                  <span id="ref-trimesters-value" class="font-display font-bold font-mono-num text-amber-600 dark:text-amber-400">
                    ${i} ${l(o)}
                  </span>
                </div>
                <div class="flex items-center justify-between gap-2">
                  <span class="text-slate-600 dark:text-zinc-400">${l(n.discountGivenLabel)}</span>
                  <span id="ref-discount-value" class="font-display font-bold font-mono-num text-slate-900 dark:text-white">
                    ${u}
                  </span>
                </div>
              </div>

              <div class="space-y-2.5">
                <a
                  id="ref-share-link"
                  href="${p}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors"
                >
                  ${t.messageCircle}
                  <span>${l(n.shareDirectBtn)}</span>
                </a>
                <button
                  type="button"
                  data-action="copy-invite"
                  class="w-full py-2.5 px-4 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#16171F] hover:border-amber-500/50 text-slate-700 dark:text-zinc-200 font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  ${t.copy}
                  <span>${l(n.copyInviteBtn)}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `}function T(){let n=r[s.lang].contactSection,i=[t.instagram,t.facebook,t.youtube,t.mail];return`
    <section id="contato" class="py-14 sm:py-16 border-b border-slate-200/80 dark:border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-10">
          <div class="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400 mb-2">
            ${t.sparkle}
            <span>${l(n.kicker)}</span>
          </div>
          <h2 class="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
            ${l(n.titleStart)}
            <span class="text-amber-500 dark:text-amber-400"> ${l(n.titleHighlight)}</span>
          </h2>
          <p class="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
            ${l(n.subtitle)}
          </p>
        </div>

        <!-- Featured Google Business Card -->
        <div class="rounded-2xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13] p-5 sm:p-6 mb-5 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div class="flex items-start sm:items-center gap-4">
            <div class="w-12 h-12 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center shrink-0">
              ${t.googleG}
            </div>
            <div>
              <div class="flex flex-wrap items-center gap-2 text-[11px] font-bold mb-1">
                <span class="text-emerald-600 dark:text-emerald-400 tracking-wider uppercase">${l(n.googleBadge)}</span>
                <span class="text-slate-400 dark:text-zinc-600">·</span>
                <span class="text-amber-600 dark:text-amber-400">${l(n.googleRating)}</span>
              </div>
              <h3 class="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                ${l(n.googleTitle)}
              </h3>
              <p class="text-xs sm:text-[13px] text-slate-600 dark:text-zinc-400 mt-0.5">
                ${l(n.googleDesc)}
              </p>
            </div>
          </div>

          <a
            href="${e.googleBusiness}"
            target="_blank"
            rel="noopener noreferrer"
            class="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-extrabold text-xs tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 text-center"
          >
            ${l(n.googleCta)}
          </a>
        </div>

        <!-- 4 Social/Contact Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          ${n.cards.map((e,n)=>`
            <a
              href="${e.href}"
              ${e.external?`target="_blank" rel="noopener noreferrer"`:``}
              class="group p-5 rounded-2xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13] hover:border-amber-500/60 dark:hover:border-amber-400/70 transition-colors flex flex-col justify-between"
            >
              <div class="flex items-start justify-between gap-2 mb-4">
                <div class="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#171822] text-slate-700 dark:text-zinc-300 group-hover:text-amber-500 flex items-center justify-center transition-colors">
                  ${i[n]}
                </div>
                <span class="text-slate-400 dark:text-zinc-500 group-hover:text-amber-500 transition-colors">
                  ${t.externalLink}
                </span>
              </div>
              <div>
                <div class="text-xs font-medium text-slate-500 dark:text-zinc-400">${l(e.title)}</div>
                <div class="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white mt-0.5 break-all">
                  ${l(e.handle)}
                </div>
                <div class="text-xs text-slate-500 dark:text-zinc-400 mt-1">
                  ${l(e.desc)}
                </div>
              </div>
            </a>
          `).join(``)}
        </div>

        <!-- FAQ Accordion (between social cards and Erick Lysander) -->
        <div class="max-w-4xl mx-auto mb-10">
          <div class="text-center mb-5">
            <div class="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400 mb-1.5">
              ${t.sparkle}
              <span>${l(n.faq.kicker)}</span>
            </div>
            <h3 class="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white">
              ${l(n.faq.title)}
            </h3>
          </div>

          <div class="space-y-3">
            ${n.faq.items.map((e,n)=>{let r=s.openFaqIndex===n;return`
                <div class="rounded-2xl border transition-colors overflow-hidden ${r?`border-amber-500 bg-white dark:bg-[#11100C] shadow-md shadow-amber-500/10`:`border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13] hover:border-amber-500/60 dark:hover:border-amber-400/70`}">
                  <button
                    type="button"
                    data-action="toggle-faq"
                    data-faq-index="${n}"
                    aria-expanded="${r}"
                    class="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span class="font-display font-bold text-sm sm:text-base ${r?`text-amber-600 dark:text-amber-400`:`text-slate-900 dark:text-white`}">
                      ${l(e.question)}
                    </span>
                    <span class="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 ${r?`bg-amber-500 text-slate-950 rotate-180`:`bg-slate-100 dark:bg-[#171822] text-slate-600 dark:text-zinc-300`}">
                      ${t.chevronDown}
                    </span>
                  </button>
                  ${r?`
                    <div class="px-5 pb-5 pt-1 border-t border-slate-200/80 dark:border-white/10 space-y-3 text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-zinc-300 animate-panel">
                      ${e.paragraphs.map(e=>`<p>${l(e)}</p>`).join(``)}
                      ${e.summaryTitle&&e.summaryPoints?`
                        <div class="pt-2 border-t border-slate-200/70 dark:border-white/10">
                          <div class="font-display font-bold text-slate-900 dark:text-white mb-1.5">
                            ${l(e.summaryTitle)}
                          </div>
                          <ul class="space-y-1.5">
                            ${e.summaryPoints.map(e=>`
                              <li class="flex items-start gap-2">
                                <span class="text-amber-500 mt-0.5">${t.check}</span>
                                <span>${l(e)}</span>
                              </li>
                            `).join(``)}
                          </ul>
                        </div>
                      `:``}
                    </div>
                  `:``}
                </div>
              `}).join(``)}
          </div>
        </div>

        <!-- Strategist Card: ERICK LYSANDER -->
        <div class="max-w-2xl mx-auto rounded-2xl border border-amber-500/40 bg-white dark:bg-[#100E0A] p-6 sm:p-7 shadow-lg shadow-amber-500/5">
          <div class="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            ${t.erickAvatar}
            <div class="flex-1">
              <h3 class="font-display font-extrabold text-xl text-slate-900 dark:text-white tracking-wide">
                ${l(n.strategist.name)}
              </h3>
              <div class="text-xs font-bold text-amber-600 dark:text-amber-400 mt-0.5">
                ${l(n.strategist.role)}
              </div>
              <p class="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-zinc-300">
                ${l(n.strategist.bio)}
              </p>
              <div class="mt-4">
                <a
                  href="${e.whatsapp}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-xs tracking-wide transition-colors"
                >
                  ${t.messageCircle}
                  <span>${l(n.strategist.whatsappLabel)}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `}function E(){let n=r[s.lang].footer;return`
    <footer class="bg-slate-100/70 dark:bg-[#050507] pt-12 pb-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-200 dark:border-white/10">
          <!-- Col 1: Brand -->
          <div class="md:col-span-4 space-y-4">
            <a href="#top" class="inline-flex items-center gap-2.5">
              ${t.brandLogo}
              <div class="flex flex-col leading-none">
                <span class="font-display font-extrabold tracking-wider text-sm text-slate-900 dark:text-white">COSMO NOVA</span>
                <span class="font-display font-bold tracking-[0.26em] text-[10px] text-amber-600 dark:text-amber-400 mt-0.5">TECH</span>
              </div>
            </a>
            <p class="text-xs leading-relaxed text-slate-600 dark:text-[#ffffff] max-w-sm">
              ${l(n.brandDesc)}
            </p>
            <div class="flex items-center gap-2">
              <a href="${e.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="w-8 h-8 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E0F14] text-slate-600 dark:text-[#ffffff] hover:text-amber-500 flex items-center justify-center transition-colors">
                ${t.instagram.replace(`w-5 h-5`,`w-4 h-4`)}
              </a>
              <a href="${e.facebook}" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="w-8 h-8 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E0F14] text-slate-600 dark:text-[#ffffff] hover:text-amber-500 flex items-center justify-center transition-colors">
                ${t.facebook.replace(`w-5 h-5`,`w-4 h-4`)}
              </a>
              <a href="${e.youtube}" target="_blank" rel="noopener noreferrer" aria-label="YouTube" class="w-8 h-8 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E0F14] text-slate-600 dark:text-[#ffffff] hover:text-amber-500 flex items-center justify-center transition-colors">
                ${t.youtube.replace(`w-5 h-5`,`w-4 h-4`)}
              </a>
              <a href="mailto:${e.email}" aria-label="Email" class="w-8 h-8 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E0F14] text-slate-600 dark:text-[#ffffff] hover:text-amber-500 flex items-center justify-center transition-colors">
                ${t.mail}
              </a>
            </div>
          </div>

          <!-- Col 2: Navigation -->
          <div class="md:col-span-4">
            <h4 class="text-[11px] font-bold tracking-[0.14em] uppercase text-slate-900 dark:text-white mb-4">
              ${l(n.navTitle)}
            </h4>
            <ul class="space-y-2.5 text-xs text-slate-600 dark:text-[#ffffff]">
              ${n.navLinks.map(e=>`
                <li>
                  ${e.external?`<a href="${e.href}" target="_blank" rel="noopener noreferrer" class="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">${l(e.label)}</a>`:`<a href="${e.href}" data-scroll="${e.href}" class="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">${l(e.label)}</a>`}
                </li>
              `).join(``)}
            </ul>
          </div>

          <!-- Col 3: Location & Verification -->
          <div class="md:col-span-4">
            <h4 class="text-[11px] font-bold tracking-[0.14em] uppercase text-slate-900 dark:text-white mb-4">
              ${l(n.locTitle)}
            </h4>
            <div class="p-4 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13]">
              <div class="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white mb-1.5">
                <span class="text-amber-500">${t.mapPin.replace(`w-5 h-5`,`w-4 h-4`)}</span>
                <span>${l(n.locSub)}</span>
              </div>
              <p class="text-[11px] leading-relaxed text-slate-600 dark:text-[#ffffff] mb-3">
                ${l(n.locDesc)}
              </p>
              <a
                href="${e.googleBusiness}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-[11px] transition-colors"
              >
                ${l(n.locBtn)}
              </a>
            </div>
          </div>
        </div>

        <!-- Bottom Bar -->
        <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500 dark:text-zinc-500">
          <div class="text-slate-700 dark:text-[#ffffff]">${l(n.copyright)}</div>
          <div class="text-center sm:text-right">
            <span class="text-slate-800 dark:text-[#ffffff]">${l(n.taglineStart)}</span> •
            <span class="text-amber-600 dark:text-amber-400 font-semibold">${l(n.taglineHighlight)}</span>
          </div>
        </div>
      </div>
    </footer>
  `}function D(){let e=document.getElementById(`app`);e&&(e.innerHTML=`
    ${v()}
    <main>
      ${y()}
      ${b()}
      ${x()}
      ${S()}
      ${C()}
      ${w()}
      ${T()}
    </main>
    ${E()}
  `,O())}function O(){let t=document.getElementById(`app`);if(!t)return;t.querySelectorAll(`a[data-scroll]`).forEach(e=>{e.addEventListener(`click`,t=>{let n=e.getAttribute(`data-scroll`);n&&(t.preventDefault(),s.mobileMenuOpen=!1,D(),h(n))})}),t.querySelectorAll(`[data-action]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.getAttribute(`data-action`);if(t)switch(t){case`set-lang`:{let t=e.getAttribute(`data-lang`);t&&t!==s.lang&&(s.lang=t,d(t),D());break}case`toggle-theme`:s.theme=s.theme===`dark`?`light`:`dark`,u(s.theme),D();break;case`toggle-mobile-menu`:s.mobileMenuOpen=!s.mobileMenuOpen,D();break;case`select-dilemma`:{let t=e.getAttribute(`data-dilemma`);t&&(t!==s.activeDilemma&&(s.activeDilemma=t,D()),window.matchMedia(`(max-width: 1023px)`).matches&&requestAnimationFrame(()=>{document.querySelector(`#dilemma-diagnosis-panel > div:first-child`)?.scrollIntoView({behavior:`smooth`,block:`start`})}));break}case`configure-recommended`:{let t=e.getAttribute(`data-package`);t&&(s.selectedPackage=t,D(),h(`#simulador`));break}case`select-showcase-tab`:{let t=e.getAttribute(`data-tab`);t&&t!==s.activeShowcaseTab&&(s.activeShowcaseTab=t,D());break}case`set-pricing-tab`:{let t=e.getAttribute(`data-tab`);t&&t!==s.pricingTab&&(s.pricingTab=t,D());break}case`pick-package-and-scroll`:{let t=e.getAttribute(`data-package`);t&&(s.selectedPackage=t,D(),h(`#simulador`));break}case`pick-addon-and-scroll`:{let t=e.getAttribute(`data-addon`);t&&(s.selectedModule=t,D(),h(`#simulador`));break}case`sim-select-package`:{let t=e.getAttribute(`data-package`);t&&(t!==s.selectedPackage&&(s.selectedPackage=t,D()),requestAnimationFrame(()=>{document.getElementById(`sim-addon-step`)?.scrollIntoView({behavior:`smooth`,block:`start`})}));break}case`sim-select-addon`:{let t=e.getAttribute(`data-addon`);t&&(t!==s.selectedModule&&(s.selectedModule=t,D()),window.matchMedia(`(max-width: 767px)`).matches&&requestAnimationFrame(()=>{document.getElementById(`sim-proposal-summary`)?.scrollIntoView({behavior:`smooth`,block:`start`})}));break}case`toggle-referral-discount`:s.hasReferralDiscount=!s.hasReferralDiscount,D();break;case`copy-proposal`:{let e=r[s.lang],t=e.simulatorSection,n=e.packagesSection.packages,i=n.find(e=>e.id===s.selectedPackage)||n[0],a=t.addons.find(e=>e.id===s.selectedModule)||t.addons[0],o=i.price+a.price-(s.hasReferralDiscount?25:0),c=t.getDeliverables(i.id,a.id);m(t.buildProposalMessage({pkgName:i.name,pkgPrice:i.price,addonName:a.name,addonPrice:a.price,hasReferral:s.hasReferralDiscount,total:o,deliverables:c}),t.copiedToast);break}case`copy-invite`:{let e=r[s.lang].referralSection;m(e.buildInviteMessage(s.referralCount),e.copiedInviteToast);break}case`toggle-faq`:{let t=e.getAttribute(`data-faq-index`),n=t===null?NaN:Number(t);Number.isNaN(n)||(s.openFaqIndex=s.openFaqIndex===n?null:n,D());break}}})});let n=document.getElementById(`referral-slider`);n&&n.addEventListener(`input`,()=>{let t=Number(n.value)||2;s.referralCount=Math.min(4,Math.max(1,t));let i=r[s.lang].referralSection,a=s.referralCount===1?i.friendSingular:i.friendPlural,o=s.referralCount===1?i.trimesterSingular:i.trimesterPlural,l=(s.referralCount-1)/3*100;n.style.background=`linear-gradient(to right, #F59E0B 0%, #F59E0B ${l}%, rgba(148,163,184,0.35) ${l}%, rgba(148,163,184,0.35) 100%)`;let u=document.getElementById(`ref-count-label`);u&&(u.textContent=`${s.referralCount} ${a}`);let d=document.getElementById(`ref-trimesters-value`);d&&(d.textContent=`${s.referralCount} ${o}`);let f=document.getElementById(`ref-discount-value`);f&&(f.textContent=c(s.referralCount*25));let p=document.getElementById(`ref-share-link`);p&&(p.href=`${e.whatsapp}?text=${encodeURIComponent(i.buildInviteMessage(s.referralCount))}`)})}u(s.theme),d(s.lang),D();