import React, { useState } from 'react';
import {
  Check,
  Shield,
  Layers,
  ArrowRight,
  Plus,
  HelpCircle,
} from 'lucide-react';
import { CORE_PACKAGES, ADDONS } from '../data/cosmoData';
import { useCosmoLanguage } from '../utils/i18n';

interface PackagesSectionProps {
  onSelectPackage: (packageId: 'pulso' | 'sinergia' | 'premium', addonId?: 'impulso' | 'convergencia' | 'horizonte') => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({
  onSelectPackage,
}) => {
  const [activeTab, setActiveTab] = useState<'principais' | 'complementares'>('principais');
  const [expandedPackages, setExpandedPackages] = useState<Record<string, boolean>>({});
  const { t } = useCosmoLanguage();

  const togglePackageExpanded = (pkgId: string) => {
    setExpandedPackages((prev) => ({
      ...prev,
      [pkgId]: !prev[pkgId],
    }));
  };

  return (
    <section id="pacotes" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span
              data-pt="Arquitetura Modular Fechada"
              data-en="Closed Modular Architecture"
              data-es="Arquitectura Modular Cerrada"
            >
              {t('Arquitetura Modular Fechada', 'Closed Modular Architecture', 'Arquitectura Modular Cerrada')}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-100 tracking-tight">
            <span
              data-pt="Pacotes Claros. "
              data-en="Clear Packages. "
              data-es="Paquetes Claros. "
            >
              {t('Pacotes Claros. ', 'Clear Packages. ', 'Paquetes Claros. ')}
            </span>
            <span
              className="gold-gradient-text font-['Cinzel',serif]"
              data-pt="Preço Justo. Ciclo de 3 Meses."
              data-en="Fair Price. 3-Month Cycle."
              data-es="Precio Justo. Ciclo de 3 Meses."
            >
              {t(
                'Preço Justo. Ciclo de 3 Meses.',
                'Fair Price. 3-Month Cycle.',
                'Precio Justo. Ciclo de 3 Meses.'
              )}
            </span>
          </h2>
          <p
            className="mt-4 text-neutral-300 text-sm sm:text-base leading-relaxed"
            data-pt="Aqui não tem letrinha miúda nem surpresinha na fatura. Você contrata a solução para um ciclo fechado de 3 meses com implantação, entrega de mídias com Edição Avançada e domínio incluso."
            data-en="No fine print or surprises on your invoice. You hire the solution for a closed 3-month cycle with deployment, media delivered with Advanced Editing, and included domain."
            data-es="Sin letra chica ni sorpresas en la factura. Usted contrata la solución para un ciclo cerrado de 3 meses con implementación, entrega de medios con Edición Avanzada y dominio incluido."
          >
            {t(
              'Aqui não tem letrinha miúda nem surpresinha na fatura. Você contrata a solução para um ciclo fechado de 3 meses com implantação, entrega de mídias com Edição Avançada e domínio incluso.',
              'No fine print or surprises on your invoice. You hire the solution for a closed 3-month cycle with deployment, media delivered with Advanced Editing, and included domain.',
              'Sin letra chica ni sorpresas en la factura. Usted contrata la solución para un ciclo cerrado de 3 meses con implementación, entrega de medios con Edición Avanzada y dominio incluido.'
            )}
          </p>

          {/* Toggle between Core and Complementary */}
          <div className="inline-flex items-center p-1 rounded-xl bg-neutral-900 border border-neutral-800 mt-6 shadow-inner">
            <button
              onClick={() => setActiveTab('principais')}
              className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'principais'
                  ? 'bg-amber-500 text-neutral-950 shadow-md font-bold'
                  : 'text-neutral-400 hover:text-white'
              }`}
              data-pt="3 Pacotes Principais (Base)"
              data-en="3 Core Packages (Base)"
              data-es="3 Paquetes Principales (Base)"
            >
              {t('3 Pacotes Principais (Base)', '3 Core Packages (Base)', '3 Paquetes Principales (Base)')}
            </button>
            <button
              onClick={() => setActiveTab('complementares')}
              className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'complementares'
                  ? 'bg-amber-500 text-neutral-950 shadow-md font-bold'
                  : 'text-neutral-400 hover:text-white'
              }`}
              data-pt="Módulos Complementares (Expansão)"
              data-en="Complementary Modules (Expansion)"
              data-es="Módulos Complementarios (Expansión)"
            >
              {t(
                'Módulos Complementares (Expansão)',
                'Complementary Modules (Expansion)',
                'Módulos Complementarios (Expansión)'
              )}
            </button>
          </div>
        </div>

        {/* Tab 1: Core Packages */}
        {activeTab === 'principais' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CORE_PACKAGES.map((pkg) => {
              const isHighlight = pkg.highlight;
              return (
                <div
                  key={pkg.id}
                  className={`rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 relative ${
                    isHighlight
                      ? 'bg-gradient-to-b from-neutral-900 via-neutral-950 to-neutral-900 border-2 border-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.2)] md:-translate-y-2'
                      : 'bg-neutral-950/80 border border-neutral-800 hover:border-neutral-700 shadow-xl'
                  }`}
                >
                  {/* Top Badge */}
                  {pkg.badge && (
                    <div
                      className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        isHighlight
                          ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 shadow-lg'
                          : 'bg-neutral-800 text-amber-300 border border-neutral-700'
                      }`}
                      data-pt={pkg.badge}
                      data-en={pkg.badge_en}
                      data-es={pkg.badge_es}
                    >
                      {t(pkg.badge, pkg.badge_en || '', pkg.badge_es || '')}
                    </div>
                  )}

                  <div>
                    {/* Header */}
                    <div className="mb-5">
                      <h3
                        className="text-2xl font-bold text-neutral-100 font-['Cinzel',serif]"
                        data-pt={pkg.name}
                        data-en={pkg.name_en}
                        data-es={pkg.name_es}
                      >
                        {t(pkg.name, pkg.name_en, pkg.name_es)}
                      </h3>
                      <p
                        className="text-xs text-neutral-400 mt-1 min-h-[36px]"
                        data-pt={pkg.tagline}
                        data-en={pkg.tagline_en}
                        data-es={pkg.tagline_es}
                      >
                        {t(pkg.tagline, pkg.tagline_en, pkg.tagline_es)}
                      </p>
                    </div>

                    {/* Price Block */}
                    <div className="py-4 px-5 rounded-xl bg-neutral-900/90 border border-neutral-800/80 mb-6">
                      <div className="flex items-baseline gap-1">
                        <span
                          className="text-xs text-neutral-400 font-mono"
                          data-pt="R$"
                          data-en="R$"
                          data-es="R$"
                        >
                          R$
                        </span>
                        <span
                          className="text-4xl font-extrabold text-amber-400 font-mono"
                          data-pt={pkg.price.toString()}
                          data-en={pkg.price.toString()}
                          data-es={pkg.price.toString()}
                        >
                          {pkg.price}
                        </span>
                        <span
                          className="text-xs text-neutral-400 ml-1"
                          data-pt={`/ ${pkg.period}`}
                          data-en={`/ ${pkg.period_en}`}
                          data-es={`/ ${pkg.period_es}`}
                        >
                          / {t(pkg.period, pkg.period_en, pkg.period_es)}
                        </span>
                      </div>
                      <div className="text-[11px] text-neutral-400 mt-1 flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5 text-amber-400" />
                        <span
                          data-pt="Sem assinatura forçada nem pegadinha"
                          data-en="No forced subscriptions or surprises"
                          data-es="Sin suscripción forzada ni sorpresas"
                        >
                          {t(
                            'Sem assinatura forçada nem pegadinha',
                            'No forced subscriptions or surprises',
                            'Sin suscripción forzada ni sorpresas'
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Key Metrics Quick Pill */}
                    <div className="grid grid-cols-2 gap-2 text-xs mb-6">
                      <div className="p-2.5 rounded-lg bg-neutral-900/60 border border-neutral-800">
                        <div
                          className="text-amber-400 font-bold font-mono text-sm"
                          data-pt={`${pkg.googleEmpresaUpdates}x/semana`}
                          data-en={`${pkg.googleEmpresaUpdates}x/week`}
                          data-es={`${pkg.googleEmpresaUpdates}x/semana`}
                        >
                          {t(`${pkg.googleEmpresaUpdates}x/semana`, `${pkg.googleEmpresaUpdates}x/week`, `${pkg.googleEmpresaUpdates}x/semana`)}
                        </div>
                        <div
                          className="text-[11px] text-neutral-400"
                          data-pt="Google Empresa"
                          data-en="Google Business"
                          data-es="Google Empresa"
                        >
                          {t('Google Empresa', 'Google Business', 'Google Empresa')}
                        </div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-neutral-900/60 border border-neutral-800">
                        <div
                          className="text-amber-400 font-bold font-mono text-sm"
                          data-pt={`${pkg.mediaImages + pkg.mediaVideos} peças`}
                          data-en={`${pkg.mediaImages + pkg.mediaVideos} assets`}
                          data-es={`${pkg.mediaImages + pkg.mediaVideos} piezas`}
                        >
                          {t(`${pkg.mediaImages + pkg.mediaVideos} peças`, `${pkg.mediaImages + pkg.mediaVideos} assets`, `${pkg.mediaImages + pkg.mediaVideos} piezas`)}
                        </div>
                        <div
                          className="text-[11px] text-neutral-400"
                          data-pt="Edição Avançada"
                          data-en="Advanced Editing"
                          data-es="Edición Avanzada"
                        >
                          {t('Edição Avançada', 'Advanced Editing', 'Edición Avanzada')}
                        </div>
                      </div>
                    </div>

                    {/* Feature list */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center justify-between">
                        <div
                          className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold"
                          data-pt="O que está incluso:"
                          data-en="What is included:"
                          data-es="Lo que está incluido:"
                        >
                          {t('O que está incluso:', 'What is included:', 'Lo que está incluido:')}
                        </div>
                        <button
                          type="button"
                          onClick={() => togglePackageExpanded(pkg.id)}
                          className="package-features-toggle lg:hidden text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <span
                            data-pt={expandedPackages[pkg.id] ? 'Ocultar itens ↑' : 'Ver o que está incluso ↓'}
                            data-en={expandedPackages[pkg.id] ? 'Hide items ↑' : 'See what is included ↓'}
                            data-es={expandedPackages[pkg.id] ? 'Ocultar ítems ↑' : 'Ver lo que está incluido ↓'}
                          >
                            {expandedPackages[pkg.id]
                              ? t('Ocultar itens ↑', 'Hide items ↑', 'Ocultar ítems ↑')
                              : t('Ver o que está incluso ↓', 'See what is included ↓', 'Ver lo que está incluido ↓')}
                          </span>
                        </button>
                      </div>

                      <ul
                        className={`package-features-list space-y-2.5 text-xs text-neutral-300 ${
                          expandedPackages[pkg.id] ? 'block' : 'hidden lg:block'
                        } transition-all`}
                      >
                        {pkg.features.map((feat, idx) => {
                          const featEn = pkg.features_en[idx] || feat;
                          const featEs = pkg.features_es[idx] || feat;
                          return (
                            <li key={idx} className="flex items-start gap-2.5">
                              <div className="p-0.5 rounded-full bg-amber-400/20 text-amber-400 mt-0.5 flex-shrink-0">
                                <Check className="w-3 h-3 stroke-[3]" />
                              </div>
                              <span
                                className="leading-snug"
                                data-pt={feat}
                                data-en={featEn}
                                data-es={featEs}
                              >
                                {t(feat, featEn, featEs)}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <div className="pt-4 border-t border-neutral-800/80">
                    <button
                      onClick={() => {
                        onSelectPackage(pkg.id);
                        const el = document.getElementById('simulador');
                        el?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        isHighlight
                          ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 shadow-[0_0_20px_rgba(245,158,11,0.4)]'
                          : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-100 border border-neutral-700 hover:border-amber-400'
                      }`}
                    >
                      <span
                        data-pt="Simular e Contratar"
                        data-en="Simulate & Contract"
                        data-es="Simular y Contratar"
                      >
                        {t('Simular e Contratar', 'Simulate & Contract', 'Simular y Contratar')}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Tab 2: Complementary Add-ons */}
        {activeTab === 'complementares' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-xs sm:text-sm text-neutral-200">
              <HelpCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong
                  className="text-amber-300 font-semibold"
                  data-pt="Regra de Elegibilidade: "
                  data-en="Eligibility Rule: "
                  data-es="Regla de Elegibilidad: "
                >
                  {t('Regra de Elegibilidade: ', 'Eligibility Rule: ', 'Regla de Elegibilidad: ')}
                </strong>
                <span
                  data-pt="Os pacotes complementares são extensões modulares e ampliam a capacidade do pacote principal. Para contratar um complementar, é necessário ter um dos 3 pacotes principais ativos (Pulso de Partida, Sinergia 21 ou Cosmo Nexo Premium)."
                  data-en="Complementary add-on packages are modular extensions that expand the capacity of the core package. To contract an add-on, you must have an active core package (Pulso de Partida, Sinergia 21, or Cosmo Nexo Premium)."
                  data-es="Los paquetes complementarios son extensiones modulares que amplían la capacidad del paquete principal. Para contratar un complementario, es necesario tener uno de los 3 paquetes principales activos (Pulso de Partida, Sinergia 21 o Cosmo Nexo Premium)."
                >
                  {t(
                    'Os pacotes complementares são extensões modulares e ampliam a capacidade do pacote principal. Para contratar um complementar, é necessário ter um dos 3 pacotes principais ativos (Pulso de Partida, Sinergia 21 ou Cosmo Nexo Premium).',
                    'Complementary add-on packages are modular extensions that expand the capacity of the core package. To contract an add-on, you must have an active core package (Pulso de Partida, Sinergia 21, or Cosmo Nexo Premium).',
                    'Los paquetes complementarios son extensiones modulares que amplían la capacidad del paquete principal. Para contratar un complementario, es necesario tener uno de los 3 paquetes principales activos (Pulso de Partida, Sinergia 21 o Cosmo Nexo Premium).'
                  )}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ADDONS.map((addon) => (
                <div
                  key={addon.id}
                  className="rounded-2xl p-6 bg-neutral-950/80 border border-neutral-800 hover:border-amber-500/50 transition-all flex flex-col justify-between shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className="text-xs font-mono uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20"
                        data-pt="Módulo de Expansão"
                        data-en="Expansion Module"
                        data-es="Módulo de Expansión"
                      >
                        {t('Módulo de Expansão', 'Expansion Module', 'Módulo de Expansión')}
                      </span>
                      <span className="text-2xl font-black text-amber-400 font-mono">
                        + R$ {addon.price}
                      </span>
                    </div>

                    <h3
                      className="text-xl font-bold text-neutral-100 font-['Cinzel',serif] mb-2"
                      data-pt={addon.name}
                      data-en={addon.name_en}
                      data-es={addon.name_es}
                    >
                      {t(addon.name, addon.name_en, addon.name_es)}
                    </h3>

                    <p
                      className="text-xs text-neutral-300 leading-relaxed mb-6"
                      data-pt={addon.description}
                      data-en={addon.description_en}
                      data-es={addon.description_es}
                    >
                      {t(addon.description, addon.description_en, addon.description_es)}
                    </p>

                    <div className="space-y-2 text-xs text-neutral-300 bg-neutral-900/60 p-4 rounded-xl border border-neutral-800/80 mb-6">
                      <div className="flex items-center justify-between">
                        <span
                          className="text-neutral-400"
                          data-pt="Domínios Adicionais:"
                          data-en="Additional Domains:"
                          data-es="Dominios Adicionales:"
                        >
                          {t('Domínios Adicionais:', 'Additional Domains:', 'Dominios Adicionales:')}
                        </span>
                        <span
                          className="text-amber-300 font-semibold"
                          data-pt={addon.extraDomains}
                          data-en={addon.extraDomains_en}
                          data-es={addon.extraDomains_es}
                        >
                          {t(addon.extraDomains, addon.extraDomains_en, addon.extraDomains_es)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span
                          className="text-neutral-400"
                          data-pt="Posts Redes Sociais:"
                          data-en="Social Media Posts:"
                          data-es="Publicaciones en Redes:"
                        >
                          {t('Posts Redes Sociais:', 'Social Media Posts:', 'Publicaciones en Redes:')}
                        </span>
                        <span
                          className="text-neutral-100 font-semibold"
                          data-pt={`+${addon.extraPostsWeeklyPerNetwork}/sem por rede`}
                          data-en={`+${addon.extraPostsWeeklyPerNetwork}/wk per network`}
                          data-es={`+${addon.extraPostsWeeklyPerNetwork}/sem por red`}
                        >
                          {t(
                            `+${addon.extraPostsWeeklyPerNetwork}/sem por rede`,
                            `+${addon.extraPostsWeeklyPerNetwork}/wk per network`,
                            `+${addon.extraPostsWeeklyPerNetwork}/sem por red`
                          )}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span
                          className="text-neutral-400"
                          data-pt="Google Empresa:"
                          data-en="Google Business:"
                          data-es="Google Empresa:"
                        >
                          {t('Google Empresa:', 'Google Business:', 'Google Empresa:')}
                        </span>
                        <span
                          className="text-neutral-100 font-semibold"
                          data-pt={`+${addon.extraGoogleUpdatesWeekly} atualização/sem`}
                          data-en={`+${addon.extraGoogleUpdatesWeekly} update/wk`}
                          data-es={`+${addon.extraGoogleUpdatesWeekly} actualización/sem`}
                        >
                          {t(
                            `+${addon.extraGoogleUpdatesWeekly} atualização/sem`,
                            `+${addon.extraGoogleUpdatesWeekly} update/wk`,
                            `+${addon.extraGoogleUpdatesWeekly} actualización/sem`
                          )}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span
                          className="text-neutral-400"
                          data-pt="Mídias Edição Avançada:"
                          data-en="Advanced Edited Media:"
                          data-es="Medios Edición Avanzada:"
                        >
                          {t('Mídias Edição Avançada:', 'Advanced Edited Media:', 'Medios Edición Avanzada:')}
                        </span>
                        <span
                          className="text-neutral-100 font-semibold"
                          data-pt={`+${addon.extraImages} imagens | +${addon.extraVideos} vídeos`}
                          data-en={`+${addon.extraImages} images | +${addon.extraVideos} videos`}
                          data-es={`+${addon.extraImages} imágenes | +${addon.extraVideos} videos`}
                        >
                          {t(
                            `+${addon.extraImages} imagens | +${addon.extraVideos} vídeos`,
                            `+${addon.extraImages} images | +${addon.extraVideos} videos`,
                            `+${addon.extraImages} imágenes | +${addon.extraVideos} videos`
                          )}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onSelectPackage('sinergia', addon.id);
                      const el = document.getElementById('simulador');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full py-3 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-amber-300 border border-neutral-700 hover:border-amber-400 font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span
                      data-pt="Adicionar no Simulador"
                      data-en="Add to Simulator"
                      data-es="Agregar al Simulador"
                    >
                      {t('Adicionar no Simulador', 'Add to Simulator', 'Agregar al Simulador')}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Operational Cycle Explanation Card */}
        <div className="mt-14 rounded-2xl bg-neutral-900/80 border border-neutral-800 p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div
                className="text-amber-400 text-xs font-mono uppercase tracking-wider"
                data-pt="Regra Nº 1"
                data-en="Rule #1"
                data-es="Regla Nº 1"
              >
                {t('Regra Nº 1', 'Rule #1', 'Regla Nº 1')}
              </div>
              <h4
                className="text-base font-bold text-neutral-100"
                data-pt="Ciclo Padrão de 3 Meses"
                data-en="Standard 3-Month Cycle"
                data-es="Ciclo Estándar de 3 Meses"
              >
                {t('Ciclo Padrão de 3 Meses', 'Standard 3-Month Cycle', 'Ciclo Estándar de 3 Meses')}
              </h4>
              <p
                className="text-xs text-neutral-300 leading-relaxed"
                data-pt="Tempo perfeito para o Google indexar o perfil, o YouTube engatar no algoritmo e sua empresa ver os primeiros resultados consistentes sem pressa descuidada."
                data-en="The ideal timeframe for Google to index your profile, YouTube to gain algorithmic traction, and your business to see consistent early results."
                data-es="Tiempo ideal para que Google indexe el perfil, YouTube tome tracción en el algoritmo y su empresa vea los primeros resultados consistentes."
              >
                {t(
                  'Tempo perfeito para o Google indexar o perfil, o YouTube engatar no algoritmo e sua empresa ver os primeiros resultados consistentes sem pressa descuidada.',
                  'The ideal timeframe for Google to index your profile, YouTube to gain algorithmic traction, and your business to see consistent early results.',
                  'Tiempo ideal para que Google indexe el perfil, YouTube tome tracción en el algoritmo y su empresa vea los primeros resultados consistentes.'
                )}
              </p>
            </div>

            <div className="space-y-2">
              <div
                className="text-amber-400 text-xs font-mono uppercase tracking-wider"
                data-pt="Regra Nº 2"
                data-en="Rule #2"
                data-es="Regla Nº 2"
              >
                {t('Regra Nº 2', 'Rule #2', 'Regla Nº 2')}
              </div>
              <h4
                className="text-base font-bold text-neutral-100"
                data-pt="Atualização Trimestral Opcional"
                data-en="Optional Quarterly Update"
                data-es="Actualización Trimestral Opcional"
              >
                {t(
                  'Atualização Trimestral Opcional',
                  'Optional Quarterly Update',
                  'Actualización Trimestral Opcional'
                )}
              </h4>
              <p
                className="text-xs text-neutral-300 leading-relaxed"
                data-pt="Ao final dos 3 meses, você escolhe se renova a rodada de atualizações. Se preferir pausar, seu site, vídeos e perfil continuam no ar sem custo surpresa."
                data-en="At the end of 3 months, you choose whether to renew updates. If you choose to pause, your website, videos, and profile remain live with zero surprise costs."
                data-es="Al finalizar los 3 meses, usted elige si renueva las actualizaciones. Si prefiere pausar, su web, videos y perfil siguen activos sin costos sorpresa."
              >
                {t(
                  'Ao final dos 3 meses, você escolhe se renova a rodada de atualizações. Se preferir pausar, seu site, vídeos e perfil continuam no ar sem custo surpresa.',
                  'At the end of 3 months, you choose whether to renew updates. If you choose to pause, your website, videos, and profile remain live with zero surprise costs.',
                  'Al finalizar los 3 meses, usted elige si renueva las actualizaciones. Si prefiere pausar, su web, videos y perfil siguen activos sin costos sorpresa.'
                )}
              </p>
            </div>

            <div className="space-y-2">
              <div
                className="text-amber-400 text-xs font-mono uppercase tracking-wider"
                data-pt="Regra Nº 3"
                data-en="Rule #3"
                data-es="Regla Nº 3"
              >
                {t('Regra Nº 3', 'Rule #3', 'Regla Nº 3')}
              </div>
              <h4
                className="text-base font-bold text-neutral-100"
                data-pt="Mídia com Edição Avançada"
                data-en="Media with Advanced Editing"
                data-es="Medios con Edición Avanzada"
              >
                {t('Mídia com Edição Avançada', 'Media with Advanced Editing', 'Medios con Edición Avanzada')}
              </h4>
              <p
                className="text-xs text-neutral-300 leading-relaxed"
                data-pt="Nada de imagens genéricas tiradas de banco comum. Tratamos cada vídeo e arte para passar o visual de uma marca grande, sólida e confiável."
                data-en="No generic stock images. We treat each video and artwork to convey the authority and visual polish of an established, trustworthy brand."
                data-es="Nada de imágenes genéricas de bancos comunes. Procesamos cada video y arte para transmitir la estética de una marca sólida y confiable."
              >
                {t(
                  'Nada de imagens genéricas tiradas de banco comum. Tratamos cada vídeo e arte para passar o visual de uma marca grande, sólida e confiável.',
                  'No generic stock images. We treat each video and artwork to convey the authority and visual polish of an established, trustworthy brand.',
                  'Nada de imágenes genéricas de bancos comunes. Procesamos cada video y arte para transmitir la estética de una marca sólida y confiable.'
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
