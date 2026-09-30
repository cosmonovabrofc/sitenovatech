import React, { useState } from 'react';
import {
  MapPin,
  Star,
  Youtube,
  Instagram,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Cpu,
  Sparkles,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/cosmoData';
import { useCosmoLanguage } from '../utils/i18n';

export const MethodologyShowcase: React.FC = () => {
  const [activePreviewTab, setActivePreviewTab] = useState<'google' | 'youtube' | 'instagram'>('google');
  const { t } = useCosmoLanguage();

  return (
    <section id="google-empresa" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span
              data-pt="Engenharia de Presença Sem Enrolação"
              data-en="No-Nonsense Presence Engineering"
              data-es="Ingeniería de Presencia Sin Vueltas"
            >
              {t(
                'Engenharia de Presença Sem Enrolação',
                'No-Nonsense Presence Engineering',
                'Ingeniería de Presencia Sin Vueltas'
              )}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-100 tracking-tight">
            <span
              data-pt="Como Colocamos a Sua Empresa "
              data-en="How We Put Your Business "
              data-es="Cómo Ponemos a Su Empresa "
            >
              {t(
                'Como Colocamos a Sua Empresa ',
                'How We Put Your Business ',
                'Cómo Ponemos a Su Empresa '
              )}
            </span>
            <span
              className="gold-gradient-text font-['Cinzel',serif]"
              data-pt="no Mapa da Sua Região"
              data-en="on the Map of Your Region"
              data-es="en el Mapa de Su Región"
            >
              {t(
                'no Mapa da Sua Região',
                'on the Map of Your Region',
                'en el Mapa de Su Región'
              )}
            </span>
          </h2>
          <p
            className="mt-3 text-neutral-300 text-sm sm:text-base leading-relaxed"
            data-pt="Esqueça as teorias mirabolantes de agências convencionais. Nós focamos nas pontas operacionais que trazem faturamento real e constroem autoridade contínua."
            data-en="Forget far-fetched theories from conventional agencies. We focus on the operational levers that drive real revenue and build ongoing authority."
            data-es="Olvide las teorías rebuscadas de agencias convencionales. Nos enfocamos en los pilares operativos que generan facturación real y construyen autoridad continua."
          >
            {t(
              'Esqueça as teorias mirabolantes de agências convencionais. Nós focamos nas pontas operacionais que trazem faturamento real e constroem autoridade contínua.',
              'Forget far-fetched theories from conventional agencies. We focus on the operational levers that drive real revenue and build ongoing authority.',
              'Olvide las teorías rebuscadas de agencias convencionales. Nos enfocamos en los pilares operativos que generan facturación real y construyen autoridad continua.'
            )}
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-amber-500/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6" />
            </div>
            <h3
              className="text-lg font-bold text-neutral-100 mb-2"
              data-pt="Google Empresa Ativo"
              data-en="Active Google Business"
              data-es="Google Empresa Activo"
            >
              {t('Google Empresa Ativo', 'Active Google Business', 'Google Empresa Activo')}
            </h3>
            <p
              className="text-xs text-neutral-300 leading-relaxed"
              data-pt="Atualizações semanais consistentes no seu perfil do Google. Quem pesquisa pelo seu serviço na sua região te encontra primeiro, com fotos, novidades e reputação impecável."
              data-en="Consistent weekly updates on your Google Business profile. Anyone searching for your service locally finds you first, with photos, news, and 5-star reputation."
              data-es="Actualizaciones semanales consistentes en su perfil de Google. Quien busque su servicio en su región lo encuentra primero, con fotos, novedades y reputación impecable."
            >
              {t(
                'Atualizações semanais consistentes no seu perfil do Google. Quem pesquisa pelo seu serviço na sua região te encontra primeiro, com fotos, novidades e reputação impecável.',
                'Consistent weekly updates on your Google Business profile. Anyone searching for your service locally finds you first, with photos, news, and 5-star reputation.',
                'Actualizaciones semanales consistentes en su perfil de Google. Quien busque su servicio en su región lo encuentra primero, con fotos, novedades y reputación impecable.'
              )}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-amber-500/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center mb-4">
              <Youtube className="w-6 h-6" />
            </div>
            <h3
              className="text-lg font-bold text-neutral-100 mb-2"
              data-pt="YouTube como Pilar"
              data-en="YouTube as a Pillar"
              data-es="YouTube como Pilar"
            >
              {t('YouTube como Pilar', 'YouTube as a Pillar', 'YouTube como Pilar')}
            </h3>
            <p
              className="text-xs text-neutral-300 leading-relaxed"
              data-pt="O YouTube é o segundo maior buscador do planeta. Criamos seu vídeo institucional de apresentação e alimentamos o canal com Shorts dinâmicos que ranqueiam no Google."
              data-en="YouTube is the second largest search engine on earth. We create your institutional video and feed the channel with dynamic Shorts that rank on Google."
              data-es="YouTube es el segundo mayor buscador del planeta. Creamos su video institucional de presentación y alimentamos el canal con Shorts dinámicos que posicionan en Google."
            >
              {t(
                'O YouTube é o segundo maior buscador do planeta. Criamos seu vídeo institucional de apresentação e alimentamos o canal com Shorts dinâmicos que ranqueiam no Google.',
                'YouTube is the second largest search engine on earth. We create your institutional video and feed the channel with dynamic Shorts that rank on Google.',
                'YouTube es el segundo mayor buscador del planeta. Creamos su video institucional de presentación y alimentamos el canal con Shorts dinámicos que posicionan en Google.'
              )}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-amber-500/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3
              className="text-lg font-bold text-neutral-100 mb-2"
              data-pt="Edição Avançada"
              data-en="Advanced Editing"
              data-es="Edición Avanzada"
            >
              {t('Edição Avançada', 'Advanced Editing', 'Edición Avanzada')}
            </h3>
            <p
              className="text-xs text-neutral-300 leading-relaxed"
              data-pt="Nada de artes amadoras de aplicativos de celular. Todas as imagens e vídeos passam por tratamento de cor, tipografia profissional e cortes de alta retenção visual."
              data-en="No amateur phone-app graphics. All images and videos undergo color grading, professional typography, and high-retention visual editing."
              data-es="Nada de artes aficionadas de aplicaciones móviles. Todas las imágenes y videos pasan por tratamiento de color, tipografía profesional y edición de alta retención."
            >
              {t(
                'Nada de artes amadoras de aplicativos de celular. Todas as imagens e vídeos passam por tratamento de cor, tipografia profissional e cortes de alta retenção visual.',
                'No amateur phone-app graphics. All images and videos undergo color grading, professional typography, and high-retention visual editing.',
                'Nada de artes aficionadas de aplicaciones móviles. Todas las imágenes y videos pasan por tratamiento de color, tipografía profesional y edición de alta retención.'
              )}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-amber-500/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3
              className="text-lg font-bold text-neutral-100 mb-2"
              data-pt="Soberania dos Dados"
              data-en="Data Sovereignty"
              data-es="Soberanía de Datos"
            >
              {t('Soberania dos Dados', 'Data Sovereignty', 'Soberanía de Datos')}
            </h3>
            <p
              className="text-xs text-neutral-300 leading-relaxed"
              data-pt="Domínio registrado em seu nome e canais no seu e-mail. Você não fica amarrado a contratos reféns. Sua empresa é dona da própria infraestrutura."
              data-en="Domain registered in your name and channels linked to your email. You are never trapped in hostage contracts. Your company owns its digital infrastructure."
              data-es="Dominio registrado a su nombre y canales en su correo. Sin contratos rehenes. Su empresa es dueña de su propia infraestructura."
            >
              {t(
                'Domínio registrado em seu nome e canais no seu e-mail. Você não fica amarrado a contratos reféns. Sua empresa é dona da própria infraestrutura.',
                'Domain registered in your name and channels linked to your email. You are never trapped in hostage contracts. Your company owns its digital infrastructure.',
                'Dominio registrado a su nombre y canales en su correo. Sin contratos rehenes. Su empresa es dueña de su propia infraestructura.'
              )}
            </p>
          </div>
        </div>

        {/* Live Channel Mockup Interactive Box */}
        <div className="rounded-3xl bg-neutral-950 border border-amber-500/30 overflow-hidden shadow-2xl">
          {/* Mockup Bar Navigation */}
          <div className="px-6 py-4 bg-neutral-900 border-b border-neutral-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="text-xs font-mono text-neutral-400 ml-3">
                painel_presenca_integrada.cosmonova.tech
              </span>
            </div>

            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-neutral-950 border border-neutral-800 text-xs">
              <button
                onClick={() => setActivePreviewTab('google')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                  activePreviewTab === 'google'
                    ? 'bg-amber-500 text-neutral-950 font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
                data-pt="Perfil no Google"
                data-en="Google Profile"
                data-es="Perfil en Google"
              >
                {t('Perfil no Google', 'Google Profile', 'Perfil en Google')}
              </button>
              <button
                onClick={() => setActivePreviewTab('youtube')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                  activePreviewTab === 'youtube'
                    ? 'bg-amber-500 text-neutral-950 font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
                data-pt="Canal YouTube"
                data-en="YouTube Channel"
                data-es="Canal YouTube"
              >
                {t('Canal YouTube', 'YouTube Channel', 'Canal YouTube')}
              </button>
              <button
                onClick={() => setActivePreviewTab('instagram')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                  activePreviewTab === 'instagram'
                    ? 'bg-amber-500 text-neutral-950 font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
                data-pt="Instagram Programado"
                data-en="Scheduled Instagram"
                data-es="Instagram Programado"
              >
                {t('Instagram Programado', 'Scheduled Instagram', 'Instagram Programado')}
              </button>
            </div>
          </div>

          {/* Mockup Content Views */}
          <div className="p-6 sm:p-10">
            {activePreviewTab === 'google' && (
              <div className="max-w-3xl mx-auto space-y-6">
                <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 flex flex-col sm:flex-row items-start justify-between gap-6">
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-500/10 text-blue-400 text-xs font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span
                        data-pt="Perfil Verificado no Google Empresa"
                        data-en="Verified Google Business Profile"
                        data-es="Perfil Verificado en Google Empresa"
                      >
                        {t(
                          'Perfil Verificado no Google Empresa',
                          'Verified Google Business Profile',
                          'Perfil Verificado en Google Empresa'
                        )}
                      </span>
                    </div>
                    <h4
                      className="text-2xl font-bold text-neutral-100 font-['Cinzel',serif]"
                      data-pt="Sua Empresa no Google Maps e Busca"
                      data-en="Your Business on Google Maps & Search"
                      data-es="Su Empresa en Google Maps y Búsqueda"
                    >
                      {t(
                        'Sua Empresa no Google Maps e Busca',
                        'Your Business on Google Maps & Search',
                        'Su Empresa en Google Maps y Búsqueda'
                      )}
                    </h4>
                    <div className="flex items-center gap-2 text-amber-400 text-sm">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400" />
                        ))}
                      </div>
                      <span
                        className="font-bold text-neutral-100"
                        data-pt="5.0"
                        data-en="5.0"
                        data-es="5.0"
                      >
                        5.0
                      </span>
                      <span
                        className="text-xs text-neutral-400"
                        data-pt="(Avaliações reais de clientes)"
                        data-en="(Real client reviews)"
                        data-es="(Reseñas reales de clientes)"
                      >
                        {t(
                          '(Avaliações reais de clientes)',
                          '(Real client reviews)',
                          '(Reseñas reales de clientes)'
                        )}
                      </span>
                    </div>
                    <p
                      className="text-xs text-neutral-300 leading-relaxed"
                      data-pt="Endereço cadastrado, horário de atendimento atualizado, catálogo de serviços e publicações semanais com novidades e fotos de alta resolução."
                      data-en="Registered address, updated business hours, service catalog, and weekly posts with updates and high-resolution photos."
                      data-es="Dirección registrada, horario actualizado, catálogo de servicios y publicaciones semanales con novedades y fotos de alta resolución."
                    >
                      {t(
                        'Endereço cadastrado, horário de atendimento atualizado, catálogo de serviços e publicações semanais com novidades e fotos de alta resolução.',
                        'Registered address, updated business hours, service catalog, and weekly posts with updates and high-resolution photos.',
                        'Dirección registrada, horario actualizado, catálogo de servicios y publicaciones semanales con novedades y fotos de alta resolución.'
                      )}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 w-full sm:w-auto">
                    <a
                      href={CONTACT_INFO.googleProfile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md"
                    >
                      <span
                        data-pt="Acessar Perfil Real"
                        data-en="View Real Profile"
                        data-es="Ver Perfil Real"
                      >
                        {t('Acessar Perfil Real', 'View Real Profile', 'Ver Perfil Real')}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <span className="text-[10px] text-neutral-400 text-center">
                      share.google/a8VHGME1kglpjCqeL
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-neutral-300">
                  <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800">
                    <div
                      className="text-amber-400 font-bold mb-1"
                      data-pt="Rotas & Ligações"
                      data-en="Directions & Calls"
                      data-es="Rutas y Llamadas"
                    >
                      {t('Rotas & Ligações', 'Directions & Calls', 'Rutas y Llamadas')}
                    </div>
                    <p
                      className="text-neutral-400 text-[11px]"
                      data-pt="Botão direto para o cliente ligar ou traçar rota pelo Waze e Google Maps em um clique."
                      data-en="Direct button for clients to call or navigate via Waze and Google Maps in one click."
                      data-es="Botón directo para llamar o trazar ruta por Waze y Google Maps en un clic."
                    >
                      {t(
                        'Botão direto para o cliente ligar ou traçar rota pelo Waze e Google Maps em um clique.',
                        'Direct button for clients to call or navigate via Waze and Google Maps in one click.',
                        'Botón directo para llamar o trazar ruta por Waze y Google Maps en un clic.'
                      )}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800">
                    <div
                      className="text-amber-400 font-bold mb-1"
                      data-pt="Atualizações Semanais"
                      data-en="Weekly Updates"
                      data-es="Actualizaciones Semanales"
                    >
                      {t('Atualizações Semanais', 'Weekly Updates', 'Actualizaciones Semanales')}
                    </div>
                    <p
                      className="text-neutral-400 text-[11px]"
                      data-pt="Postagens regulares mostrando produtos, bastidores e ofertas da sua PME."
                      data-en="Regular posts showcasing products, behind-the-scenes, and offers from your SMB."
                      data-es="Publicaciones regulares mostrando productos, entretelones y ofertas de su PYME."
                    >
                      {t(
                        'Postagens regulares mostrando produtos, bastidores e ofertas da sua PME.',
                        'Regular posts showcasing products, behind-the-scenes, and offers from your SMB.',
                        'Publicaciones regulares mostrando productos, entretelones y ofertas de su PYME.'
                      )}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800">
                    <div
                      className="text-amber-400 font-bold mb-1"
                      data-pt="Indexação Imediata"
                      data-en="Instant Indexing"
                      data-es="Indexación Inmediata"
                    >
                      {t('Indexação Imediata', 'Instant Indexing', 'Indexación Inmediata')}
                    </div>
                    <p
                      className="text-neutral-400 text-[11px]"
                      data-pt="Sua empresa aparece tanto no computador quanto no celular de quem pesquisa por perto."
                      data-en="Your company appears on desktop and mobile for nearby potential clients."
                      data-es="Su empresa aparece en computadoras y móviles para quien busca en las cercanías."
                    >
                      {t(
                        'Sua empresa aparece tanto no computador quanto no celular de quem pesquisa por perto.',
                        'Your company appears on desktop and mobile for nearby potential clients.',
                        'Su empresa aparece en computadoras y móviles para quien busca en las cercanías.'
                      )}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activePreviewTab === 'youtube' && (
              <div className="max-w-3xl mx-auto space-y-6">
                <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-full bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-500">
                      <Youtube className="w-7 h-7" />
                    </div>
                    <div>
                      <h4
                        className="text-lg font-bold text-neutral-100"
                        data-pt="Canal Oficial no YouTube (@cosmonovabr)"
                        data-en="Official YouTube Channel (@cosmonovabr)"
                        data-es="Canal Oficial en YouTube (@cosmonovabr)"
                      >
                        {t(
                          'Canal Oficial no YouTube (@cosmonovabr)',
                          'Official YouTube Channel (@cosmonovabr)',
                          'Canal Oficial en YouTube (@cosmonovabr)'
                        )}
                      </h4>
                      <p
                        className="text-xs text-neutral-400"
                        data-pt="Configurado, com capa personalizada, links institucionais e SEO de busca."
                        data-en="Configured with custom branding, institutional links, and search SEO."
                        data-es="Configurado con portada personalizada, enlaces institucionales y SEO de búsqueda."
                      >
                        {t(
                          'Configurado, com capa personalizada, links institucionais e SEO de busca.',
                          'Configured with custom branding, institutional links, and search SEO.',
                          'Configurado con portada personalizada, enlaces institucionales y SEO de búsqueda.'
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-neutral-800">
                    <div className="p-3 rounded-lg bg-neutral-950 border border-neutral-800 text-xs">
                      <span
                        className="text-amber-400 font-bold block mb-1"
                        data-pt="Vídeo Longo de Apresentação"
                        data-en="Long Presentation Video"
                        data-es="Video Largo de Presentación"
                      >
                        {t(
                          'Vídeo Longo de Apresentação',
                          'Long Presentation Video',
                          'Video Largo de Presentación'
                        )}
                      </span>
                      <p
                        className="text-neutral-400 text-[11px]"
                        data-pt="Vídeo institucional completo que explica exatamente o que sua empresa resolve."
                        data-en="Comprehensive institutional video explaining exactly what your business solves."
                        data-es="Video institucional completo que explica exactamente lo que su empresa resuelve."
                      >
                        {t(
                          'Vídeo institucional completo que explica exatamente o que sua empresa resolve.',
                          'Comprehensive institutional video explaining exactly what your business solves.',
                          'Video institucional completo que explica exactamente lo que su empresa resuelve.'
                        )}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-neutral-950 border border-neutral-800 text-xs">
                      <span
                        className="text-amber-400 font-bold block mb-1"
                        data-pt="Shorts Semanais Frequentes"
                        data-en="Frequent Weekly Shorts"
                        data-es="Shorts Semanales Frecuentes"
                      >
                        {t(
                          'Shorts Semanais Frequentes',
                          'Frequent Weekly Shorts',
                          'Shorts Semanales Frecuentes'
                        )}
                      </span>
                      <p
                        className="text-neutral-400 text-[11px]"
                        data-pt="De 25 a 49 vídeos verticais curtos aproveitando o alcance orgânico do algoritmo."
                        data-en="From 25 to 49 short vertical videos leveraging organic algorithm reach."
                        data-es="De 25 a 49 videos verticales cortos aprovechando el alcance orgánico del algoritmo."
                      >
                        {t(
                          'De 25 a 49 vídeos verticais curtos aproveitando o alcance orgânico do algoritmo.',
                          'From 25 to 49 short vertical videos leveraging organic algorithm reach.',
                          'De 25 a 49 videos verticales cortos aprovechando el alcance orgánico del algoritmo.'
                        )}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-neutral-950 border border-neutral-800 text-xs">
                      <span
                        className="text-amber-400 font-bold block mb-1"
                        data-pt="Edição Avançada"
                        data-en="Advanced Editing"
                        data-es="Edición Avanzada"
                      >
                        {t('Edição Avançada', 'Advanced Editing', 'Edición Avanzada')}
                      </span>
                      <p
                        className="text-neutral-400 text-[11px]"
                        data-pt="Legendas dinâmicas, cortes rápidos e visual atrativo que prende a atenção."
                        data-en="Dynamic captions, quick cuts, and engaging visuals that capture attention."
                        data-es="Subtítulos dinámicos, cortes rápidos y diseño visual que retiene la atención."
                      >
                        {t(
                          'Legendas dinâmicas, cortes rápidos e visual atrativo que prende a atenção.',
                          'Dynamic captions, quick cuts, and engaging visuals that capture attention.',
                          'Subtítulos dinámicos, cortes rápidos y diseño visual que retiene la atención.'
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activePreviewTab === 'instagram' && (
              <div className="max-w-3xl mx-auto space-y-6">
                <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-full bg-pink-600/20 border border-pink-500/40 flex items-center justify-center text-pink-500">
                      <Instagram className="w-7 h-7" />
                    </div>
                    <div>
                      <h4
                        className="text-lg font-bold text-neutral-100"
                        data-pt="Presença Social Programada (@cosmonovabr)"
                        data-en="Scheduled Social Presence (@cosmonovabr)"
                        data-es="Presencia Social Programada (@cosmonovabr)"
                      >
                        {t(
                          'Presença Social Programada (@cosmonovabr)',
                          'Scheduled Social Presence (@cosmonovabr)',
                          'Presencia Social Programada (@cosmonovabr)'
                        )}
                      </h4>
                      <p
                        className="text-xs text-neutral-400"
                        data-pt="Feed profissional, biografia alinhada e postagens programadas para datas estratégicas."
                        data-en="Professional feed, aligned bio, and scheduled posts for strategic dates."
                        data-es="Feed profesional, biografía optimizada y publicaciones programadas para fechas estratégicas."
                      >
                        {t(
                          'Feed profissional, biografia alinhada e postagens programadas para datas estratégicas.',
                          'Professional feed, aligned bio, and scheduled posts for strategic dates.',
                          'Feed profesional, biografía optimizada y publicaciones programadas para fechas estratégicas.'
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-neutral-300 leading-relaxed">
                    <strong
                      className="text-amber-400 block mb-1"
                      data-pt="Diferencial Preto no Branco:"
                      data-en="Clear-Cut Advantage:"
                      data-es="Diferencial Claro y Preciso:"
                    >
                      {t(
                        'Diferencial Preto no Branco:',
                        'Clear-Cut Advantage:',
                        'Diferencial Claro y Preciso:'
                      )}
                    </strong>
                    <span
                      data-pt="Nós não fazemos gestão diária de rede nem atendimento de direct de SAC. Nós produzimos ativos de mídias de alto calibre com Edição Avançada e programamos as postagens para manter a sua marca ativa, séria e profissional no radar dos seus futuros clientes."
                      data-en="We do not do daily community management or direct message customer support. We produce high-caliber media assets with Advanced Editing and schedule posts to keep your brand active, authoritative, and top-of-mind for prospective clients."
                      data-es="No hacemos gestión diaria de redes ni atención de soporte por mensaje directo. Producimos activos de medios de alto calibre con Edición Avanzada y programamos publicaciones para mantener su marca activa, sólida y profesional en el radar de futuros clientes."
                    >
                      {t(
                        'Nós não fazemos gestão diária de rede nem atendimento de direct de SAC. Nós produzimos ativos de mídias de alto calibre com Edição Avançada e programamos as postagens para manter a sua marca ativa, séria e profissional no radar dos seus futuros clientes.',
                        'We do not do daily community management or direct message customer support. We produce high-caliber media assets with Advanced Editing and schedule posts to keep your brand active, authoritative, and top-of-mind for prospective clients.',
                        'No hacemos gestión diaria de redes ni atención de soporte por mensaje directo. Producimos activos de medios de alto calibre con Edición Avanzada y programamos publicaciones para mantener su marca activa, sólida y profesional en el radar de futuros clientes.'
                      )}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
