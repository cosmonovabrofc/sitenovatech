import React, { useState } from 'react';
import {
  Sliders,
  Check,
  Tag,
  ArrowRight,
  Globe,
  Youtube,
  Instagram,
  Video,
  Image as ImageIcon,
  Copy,
  CheckCircle,
} from 'lucide-react';
import { CORE_PACKAGES, ADDONS, CONTACT_INFO } from '../data/cosmoData';
import { useCosmoLanguage } from '../utils/i18n';

interface InteractiveSimulatorProps {
  selectedPackageId: 'pulso' | 'sinergia' | 'premium';
  setSelectedPackageId: (id: 'pulso' | 'sinergia' | 'premium') => void;
  selectedAddonId: 'nenhum' | 'impulso' | 'convergencia' | 'horizonte';
  setSelectedAddonId: (id: 'nenhum' | 'impulso' | 'convergencia' | 'horizonte') => void;
}

export const InteractiveSimulator: React.FC<InteractiveSimulatorProps> = ({
  selectedPackageId,
  setSelectedPackageId,
  selectedAddonId,
  setSelectedAddonId,
}) => {
  const [hasReferralDiscount, setHasReferralDiscount] = useState<boolean>(false);
  const [copiedSuccess, setCopiedSuccess] = useState<boolean>(false);
  const { t } = useCosmoLanguage();

  const currentPkg = CORE_PACKAGES.find((p) => p.id === selectedPackageId) || CORE_PACKAGES[1];
  const currentAddon = ADDONS.find((a) => a.id === selectedAddonId);

  // Pricing calculations
  const basePrice = currentPkg.price;
  const addonPrice = currentAddon ? currentAddon.price : 0;
  const discountAmount = hasReferralDiscount ? 25 : 0;
  const totalPrice = Math.max(0, basePrice + addonPrice - discountAmount);

  // Deliverables calculations across 3-month cycle (12 weeks)
  const weeksInQuarter = 12;

  // Google Empresa updates
  const baseGoogleWeekly = currentPkg.googleEmpresaUpdates;
  const addonGoogleWeekly = currentAddon ? currentAddon.extraGoogleUpdatesWeekly : 0;
  const totalGoogleWeekly = baseGoogleWeekly + addonGoogleWeekly;
  const totalGoogleQuarter = totalGoogleWeekly * weeksInQuarter;

  // Media
  const totalImages = currentPkg.mediaImages + (currentAddon ? currentAddon.extraImages : 0);
  const totalVideos = currentPkg.mediaVideos + (currentAddon ? currentAddon.extraVideos : 0);

  // YouTube Shorts
  const totalShorts =
    currentPkg.id === 'pulso'
      ? 1 + 2 * weeksInQuarter // 25
      : currentPkg.id === 'sinergia'
      ? 1 + 3 * weeksInQuarter // 37
      : 1 + 4 * weeksInQuarter; // 49

  // Formatted message for Direct, email, or copy
  const pkgDisplayName = t(currentPkg.name, currentPkg.name_en, currentPkg.name_es);
  const addonDisplayName = currentAddon ? t(currentAddon.name, currentAddon.name_en, currentAddon.name_es) : '';
  const domainText = t(
    currentPkg.domainIncluded + (currentAddon ? ` e ${currentAddon.extraDomains}` : ''),
    currentPkg.domainIncluded_en + (currentAddon ? ` and ${currentAddon.extraDomains_en}` : ''),
    currentPkg.domainIncluded_es + (currentAddon ? ` y ${currentAddon.extraDomains_es}` : '')
  );

  const summaryText = t(
    `*COSMO NOVA TECH - SIMULAÇÃO DE PLANO*
Pacote Base: ${currentPkg.name} (R$ ${currentPkg.price})
${currentAddon ? `Módulo Complementar: ${currentAddon.name} (+R$ ${currentAddon.price})\n` : 'Sem Complementar\n'}${
      hasReferralDiscount ? 'Desconto Primeira Contratação/Indicação: -R$ 25\n' : ''
    }*TOTAL DO CICLO (3 MESES): R$ ${totalPrice}*

*Entregas Inclusas:*
• Google Empresa: ${totalGoogleWeekly}x por semana (${totalGoogleQuarter} no ciclo)
• Mídia com Edição Avançada: ${totalImages} imagens + ${totalVideos} vídeos
• YouTube: ${totalShorts} Shorts + ${currentPkg.youtubeLongVideosTotal} vídeo(s) longo(s)
• Domínio: ${domainText}
• Ciclo Fechado: 3 meses sem taxa oculta`,
    `*COSMO NOVA TECH - PLAN SIMULATION*
Core Package: ${pkgDisplayName} (R$ ${currentPkg.price})
${currentAddon ? `Add-on Module: ${addonDisplayName} (+R$ ${currentAddon.price})\n` : 'No Add-on\n'}${
      hasReferralDiscount ? 'Referral / First Contract Discount: -R$ 25\n' : ''
    }*CYCLE TOTAL (3 MONTHS): R$ ${totalPrice}*

*Included Deliverables:*
• Google Business: ${totalGoogleWeekly}x per week (${totalGoogleQuarter} in cycle)
• Advanced Edited Media: ${totalImages} images + ${totalVideos} videos
• YouTube: ${totalShorts} Shorts + ${currentPkg.youtubeLongVideosTotal} long video(s)
• Domain: ${domainText}
• Closed Cycle: 3 months without hidden fees`,
    `*COSMO NOVA TECH - SIMULACIÓN DE PLAN*
Paquete Base: ${pkgDisplayName} (R$ ${currentPkg.price})
${currentAddon ? `Módulo Complementario: ${addonDisplayName} (+R$ ${currentAddon.price})\n` : 'Sin Módulo\n'}${
      hasReferralDiscount ? 'Descuento Primera Contratación/Referido: -R$ 25\n' : ''
    }*TOTAL DEL CICLO (3 MESES): R$ ${totalPrice}*

*Entregas Incluidas:*
• Google Empresa: ${totalGoogleWeekly}x por semana (${totalGoogleQuarter} en el ciclo)
• Medios con Edición Avanzada: ${totalImages} imágenes + ${totalVideos} videos
• YouTube: ${totalShorts} Shorts + ${currentPkg.youtubeLongVideosTotal} video(s) largo(s)
• Dominio: ${domainText}
• Ciclo Cerrado: 3 meses sin costos ocultos`
  );

  const handleCopySummary = () => {
    navigator.clipboard.writeText(summaryText);
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 3000);
  };

  const handleDirectAction = () => {
    try {
      navigator.clipboard.writeText(summaryText);
      setCopiedSuccess(true);
      setTimeout(() => setCopiedSuccess(false), 3000);
    } catch (e) {
      // clipboard fallback
    }
  };

  const handleEmailAction = () => {
    const subject = encodeURIComponent(`Contratação - Plano Cosmo Nova Tech (${currentPkg.name})`);
    const body = encodeURIComponent(summaryText);
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSelectPackageWithScroll = (pkgId: 'pulso' | 'sinergia' | 'premium') => {
    setSelectedPackageId(pkgId);
    setTimeout(() => {
      const step2El = document.getElementById('simulador-passo-2');
      if (step2El) {
        step2El.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleSelectAddonWithScroll = (addonId: 'nenhum' | 'impulso' | 'convergencia' | 'horizonte') => {
    setSelectedAddonId(addonId);
    setTimeout(() => {
      const resumoEl = document.getElementById('simulador-resumo');
      if (resumoEl) {
        resumoEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 60);
  };

  return (
    <section id="simulador" className="py-20 relative bg-neutral-950/90 border-y border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sliders className="w-3.5 h-3.5" />
            <span
              data-pt="Transparência Absoluta"
              data-en="Absolute Transparency"
              data-es="Transparencia Absoluta"
            >
              {t('Transparência Absoluta', 'Absolute Transparency', 'Transparencia Absoluta')}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-100 tracking-tight">
            <span
              data-pt="Monte o Seu Pacote. "
              data-en="Build Your Package. "
              data-es="Arme Su Paquete. "
            >
              {t('Monte o Seu Pacote. ', 'Build Your Package. ', 'Arme Su Paquete. ')}
            </span>
            <span
              className="gold-gradient-text font-['Cinzel',serif]"
              data-pt="Veja no Centavo Quanto Custa."
              data-en="See Down to the Cent What It Costs."
              data-es="Vea al Centavo Cuánto Cuesta."
            >
              {t(
                'Veja no Centavo Quanto Custa.',
                'See Down to the Cent What It Costs.',
                'Vea al Centavo Cuánto Cuesta.'
              )}
            </span>
          </h2>
          <p
            className="mt-3 text-neutral-300 text-sm sm:text-base leading-relaxed"
            data-pt="Nada de propostas misteriosas enviadas por PDF dias depois. Escolha sua base, adicione módulos se quiser e veja na hora o cronograma de entregas dos 3 meses."
            data-en="No mysterious proposals sent by PDF days later. Choose your base, add modules if desired, and instantly see your 3-month delivery timeline."
            data-es="Nada de propuestas misteriosas enviadas por PDF días después. Elija su base, agregue módulos si lo desea y vea al instante el cronograma de entregas de los 3 meses."
          >
            {t(
              'Nada de propostas misteriosas enviadas por PDF dias depois. Escolha sua base, adicione módulos se quiser e veja na hora o cronograma de entregas dos 3 meses.',
              'No mysterious proposals sent by PDF days later. Choose your base, add modules if desired, and instantly see your 3-month delivery timeline.',
              'Nada de propuestas misteriosas enviadas por PDF días después. Elija su base, agregue módulos si lo desea y vea al instante el cronograma de entregas de los 3 meses.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Controls */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Base Package */}
            <div className="p-6 rounded-2xl bg-neutral-900/80 border border-neutral-800 shadow-md">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
                  <span
                    className="w-5 h-5 rounded-full bg-amber-500 text-neutral-950 flex items-center justify-center text-xs font-bold"
                    data-pt="1"
                    data-en="1"
                    data-es="1"
                  >
                    1
                  </span>
                  <span
                    data-pt="Escolha o Pacote Principal (Base)"
                    data-en="Choose Core Package (Base)"
                    data-es="Elija el Paquete Principal (Base)"
                  >
                    {t(
                      'Escolha o Pacote Principal (Base)',
                      'Choose Core Package (Base)',
                      'Elija el Paquete Principal (Base)'
                    )}
                  </span>
                </span>
                <span
                  className="text-xs text-neutral-400"
                  data-pt="Ciclo de 3 meses"
                  data-en="3-month cycle"
                  data-es="Ciclo de 3 meses"
                >
                  {t('Ciclo de 3 meses', '3-month cycle', 'Ciclo de 3 meses')}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CORE_PACKAGES.map((pkg) => {
                  const isSelected = selectedPackageId === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      onClick={() => handleSelectPackageWithScroll(pkg.id)}
                      className={`p-4 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-amber-500/15 border-amber-400 text-white shadow-[0_0_15px_rgba(245,158,11,0.25)]'
                          : 'bg-neutral-950/60 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span
                            className="text-sm font-bold font-['Cinzel',serif]"
                            data-pt={pkg.name}
                            data-en={pkg.name_en}
                            data-es={pkg.name_es}
                          >
                            {t(pkg.name, pkg.name_en, pkg.name_es)}
                          </span>
                          {isSelected && <Check className="w-4 h-4 text-amber-400" />}
                        </div>
                        <p
                          className="text-[11px] text-neutral-400 line-clamp-2"
                          data-pt={pkg.tagline}
                          data-en={pkg.tagline_en}
                          data-es={pkg.tagline_es}
                        >
                          {t(pkg.tagline, pkg.tagline_en, pkg.tagline_es)}
                        </p>
                      </div>
                      <div className="mt-3 text-lg font-mono font-extrabold text-amber-400">
                        R$ {pkg.price}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Complementary Addon */}
            <div
              id="simulador-passo-2"
              className="p-6 rounded-2xl bg-neutral-900/80 border border-neutral-800 shadow-md scroll-mt-24"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
                  <span
                    className="w-5 h-5 rounded-full bg-amber-500 text-neutral-950 flex items-center justify-center text-xs font-bold"
                    data-pt="2"
                    data-en="2"
                    data-es="2"
                  >
                    2
                  </span>
                  <span
                    data-pt="Deseja Adicionar Expansão Modular? (Opcional)"
                    data-en="Add Modular Expansion? (Optional)"
                    data-es="¿Desea Agregar Expansión Modular? (Opcional)"
                  >
                    {t(
                      'Deseja Adicionar Expansão Modular? (Opcional)',
                      'Add Modular Expansion? (Optional)',
                      '¿Desea Agregar Expansión Modular? (Opcional)'
                    )}
                  </span>
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                {/* None option */}
                <button
                  onClick={() => handleSelectAddonWithScroll('nenhum')}
                  className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                    selectedAddonId === 'nenhum'
                      ? 'bg-amber-500/15 border-amber-400 text-white shadow-[0_0_15px_rgba(245,158,11,0.25)]'
                      : 'bg-neutral-950/60 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                  }`}
                >
                  <span
                    className="text-xs font-bold"
                    data-pt="Sem Módulo"
                    data-en="No Add-on"
                    data-es="Sin Módulo"
                  >
                    {t('Sem Módulo', 'No Add-on', 'Sin Módulo')}
                  </span>
                  <span
                    className="text-[11px] text-neutral-400 mt-1"
                    data-pt="Apenas o pacote base"
                    data-en="Base package only"
                    data-es="Solo el paquete base"
                  >
                    {t('Apenas o pacote base', 'Base package only', 'Solo el paquete base')}
                  </span>
                  <span
                    className="text-xs font-mono font-semibold text-neutral-400 mt-2"
                    data-pt="+ R$ 0"
                    data-en="+ R$ 0"
                    data-es="+ R$ 0"
                  >
                    + R$ 0
                  </span>
                </button>

                {ADDONS.map((addon) => {
                  const isSelected = selectedAddonId === addon.id;
                  const addonDetailPt = `+${addon.extraImages} imagens | ${addon.extraDomains}`;
                  const addonDetailEn = `+${addon.extraImages} images | ${addon.extraDomains_en}`;
                  const addonDetailEs = `+${addon.extraImages} imágenes | ${addon.extraDomains_es}`;
                  return (
                    <button
                      key={addon.id}
                      onClick={() => handleSelectAddonWithScroll(addon.id)}
                      className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-amber-500/15 border-amber-400 text-white shadow-[0_0_15px_rgba(245,158,11,0.25)]'
                          : 'bg-neutral-950/60 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                      }`}
                    >
                      <span
                        className="text-xs font-bold font-['Cinzel',serif]"
                        data-pt={addon.name}
                        data-en={addon.name_en}
                        data-es={addon.name_es}
                      >
                        {t(addon.name, addon.name_en, addon.name_es)}
                      </span>
                      <span
                        className="text-[10px] text-neutral-400 mt-1 leading-tight"
                        data-pt={addonDetailPt}
                        data-en={addonDetailEn}
                        data-es={addonDetailEs}
                      >
                        {t(addonDetailPt, addonDetailEn, addonDetailEs)}
                      </span>
                      <span
                        className="text-xs font-mono font-extrabold text-amber-400 mt-2"
                        data-pt={`+ R$ ${addon.price}`}
                        data-en={`+ R$ ${addon.price}`}
                        data-es={`+ R$ ${addon.price}`}
                      >
                        + R$ {addon.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Referral Program Discount */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-neutral-900 to-neutral-950 border border-amber-500/30 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                  <Tag className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-neutral-100 flex items-center gap-1.5">
                    <span
                      data-pt="Benefício de Indicação / Primeira Contratação"
                      data-en="Referral / First Contract Benefit"
                      data-es="Beneficio de Referidos / Primera Contratación"
                    >
                      {t(
                        'Benefício de Indicação / Primeira Contratação',
                        'Referral / First Contract Benefit',
                        'Beneficio de Referidos / Primera Contratación'
                      )}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-400 font-mono">
                      - R$ 25,00
                    </span>
                  </div>
                  <div
                    className="text-[11px] text-neutral-400"
                    data-pt="Foi indicado por um cliente ou é sua primeira contratação na Cosmo Nova?"
                    data-en="Referred by a client or is this your first contract at Cosmo Nova?"
                    data-es="¿Fue referido por un cliente o es su primera contratación en Cosmo Nova?"
                  >
                    {t(
                      'Foi indicado por um cliente ou é sua primeira contratação na Cosmo Nova?',
                      'Referred by a client or is this your first contract at Cosmo Nova?',
                      '¿Fue referido por un cliente o es su primera contratación en Cosmo Nova?'
                    )}
                  </div>
                </div>
              </div>

              <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                <input
                  type="checkbox"
                  checked={hasReferralDiscount}
                  onChange={(e) => setHasReferralDiscount(e.target.checked)}
                  className="sr-only peer"
                  aria-label={t('Ativar desconto de indicação', 'Activate referral discount', 'Activar descuento de recomendación')}
                />
                <div className="w-11 h-6 bg-neutral-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
              </label>
            </div>
          </div>

          {/* Right Column: Live Simulator Summary Card */}
          <div
            id="simulador-resumo"
            className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-neutral-900 via-neutral-950 to-neutral-900 p-6 sm:p-8 border border-amber-500/40 shadow-2xl relative scroll-mt-24"
          >
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-6">
              <div>
                <span
                  className="text-[11px] font-mono text-amber-400 uppercase tracking-wider"
                  data-pt="Resumo da Proposta"
                  data-en="Proposal Summary"
                  data-es="Resumen de la Propuesta"
                >
                  {t('Resumo da Proposta', 'Proposal Summary', 'Resumen de la Propuesta')}
                </span>
                <h3
                  className="text-xl font-bold text-neutral-100 font-['Cinzel',serif]"
                  data-pt={`${currentPkg.name}${currentAddon ? ` + ${currentAddon.name}` : ''}`}
                  data-en={`${currentPkg.name_en}${currentAddon ? ` + ${currentAddon.name_en}` : ''}`}
                  data-es={`${currentPkg.name_es}${currentAddon ? ` + ${currentAddon.name_es}` : ''}`}
                >
                  {t(
                    `${currentPkg.name}${currentAddon ? ` + ${currentAddon.name}` : ''}`,
                    `${currentPkg.name_en}${currentAddon ? ` + ${currentAddon.name_en}` : ''}`,
                    `${currentPkg.name_es}${currentAddon ? ` + ${currentAddon.name_es}` : ''}`
                  )}
                </h3>
              </div>
              <span
                className="px-2.5 py-1 rounded-full bg-neutral-800 text-[11px] text-neutral-300 border border-neutral-700"
                data-pt="3 Meses"
                data-en="3 Months"
                data-es="3 Meses"
              >
                {t('3 Meses', '3 Months', '3 Meses')}
              </span>
            </div>

            {/* Price breakdown */}
            <div className="space-y-2 text-xs mb-6 pb-6 border-b border-neutral-800">
              <div className="flex justify-between text-neutral-300">
                <span
                  data-pt={`Pacote Base (${currentPkg.name}):`}
                  data-en={`Core Package (${currentPkg.name_en}):`}
                  data-es={`Paquete Base (${currentPkg.name_es}):`}
                >
                  {t(
                    `Pacote Base (${currentPkg.name}):`,
                    `Core Package (${currentPkg.name_en}):`,
                    `Paquete Base (${currentPkg.name_es}):`
                  )}
                </span>
                <span
                  className="font-mono text-neutral-100"
                  data-pt={`R$ ${basePrice},00`}
                  data-en={`R$ ${basePrice}.00`}
                  data-es={`R$ ${basePrice},00`}
                >
                  R$ {basePrice},00
                </span>
              </div>
              {currentAddon && (
                <div className="flex justify-between text-neutral-300">
                  <span
                    data-pt={`Módulo (${currentAddon.name}):`}
                    data-en={`Module (${currentAddon.name_en || currentAddon.name}):`}
                    data-es={`Módulo (${currentAddon.name_es || currentAddon.name}):`}
                  >
                    {t(
                      `Módulo (${currentAddon.name}):`,
                      `Module (${currentAddon.name_en || currentAddon.name}):`,
                      `Módulo (${currentAddon.name_es || currentAddon.name}):`
                    )}
                  </span>
                  <span
                    className="font-mono text-amber-300"
                    data-pt={`+ R$ ${addonPrice},00`}
                    data-en={`+ R$ ${addonPrice}.00`}
                    data-es={`+ R$ ${addonPrice},00`}
                  >
                    + R$ {addonPrice},00
                  </span>
                </div>
              )}
              {hasReferralDiscount && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span
                    data-pt="Desconto de Indicação:"
                    data-en="Referral Discount:"
                    data-es="Descuento de Referido:"
                  >
                    {t('Desconto de Indicação:', 'Referral Discount:', 'Descuento de Referido:')}
                  </span>
                  <span
                    className="font-mono"
                    data-pt="- R$ 25,00"
                    data-en="- R$ 25.00"
                    data-es="- R$ 25,00"
                  >
                    - R$ 25,00
                  </span>
                </div>
              )}
              <div className="pt-3 flex items-baseline justify-between">
                <div>
                  <span
                    className="text-sm font-bold text-neutral-100"
                    data-pt="Total do Ciclo:"
                    data-en="Cycle Total:"
                    data-es="Total del Ciclo:"
                  >
                    {t('Total do Ciclo:', 'Cycle Total:', 'Total del Ciclo:')}
                  </span>
                  <div
                    className="text-[10px] text-neutral-400"
                    data-pt="Investimento único para 3 meses"
                    data-en="One-time investment for 3 months"
                    data-es="Inversión única por 3 meses"
                  >
                    {t(
                      'Investimento único para 3 meses',
                      'One-time investment for 3 months',
                      'Inversión única por 3 meses'
                    )}
                  </div>
                </div>
                <div className="text-3xl font-extrabold text-amber-400 font-mono">
                  <span>R$ {totalPrice}</span>
                  <span
                    className="text-xs text-neutral-400 font-normal"
                    data-pt=",00"
                    data-en=".00"
                    data-es=",00"
                  >
                    {t(',00', '.00', ',00')}
                  </span>
                </div>
              </div>
            </div>

            {/* Deliverables Breakdown */}
            <div className="space-y-3 mb-8">
              <div
                className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold"
                data-pt="O que você recebe no trimestre:"
                data-en="What you receive this quarter:"
                data-es="Lo que recibe en el trimestre:"
              >
                {t(
                  'O que você recebe no trimestre:',
                  'What you receive this quarter:',
                  'Lo que recibe en el trimestre:'
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center gap-2.5">
                  <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <div
                      className="font-bold text-neutral-100 font-mono text-sm"
                      data-pt={`${totalGoogleQuarter}x`}
                      data-en={`${totalGoogleQuarter}x`}
                      data-es={`${totalGoogleQuarter}x`}
                    >
                      {totalGoogleQuarter}x
                    </div>
                    <div
                      className="text-[10px] text-neutral-400"
                      data-pt="Atualizações Google"
                      data-en="Google Updates"
                      data-es="Actualizaciones Google"
                    >
                      {t('Atualizações Google', 'Google Updates', 'Actualizaciones Google')}
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center gap-2.5">
                  <div className="p-1.5 rounded-lg bg-red-500/10 text-red-400">
                    <Youtube className="w-4 h-4" />
                  </div>
                  <div>
                    <div
                      className="font-bold text-neutral-100 font-mono text-sm"
                      data-pt={`${totalShorts} vídeos`}
                      data-en={`${totalShorts} videos`}
                      data-es={`${totalShorts} videos`}
                    >
                      {t(`${totalShorts} vídeos`, `${totalShorts} videos`, `${totalShorts} videos`)}
                    </div>
                    <div
                      className="text-[10px] text-neutral-400"
                      data-pt="Shorts no YouTube"
                      data-en="YouTube Shorts"
                      data-es="Shorts en YouTube"
                    >
                      {t('Shorts no YouTube', 'YouTube Shorts', 'Shorts en YouTube')}
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center gap-2.5">
                  <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400">
                    <ImageIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <div
                      className="font-bold text-neutral-100 font-mono text-sm"
                      data-pt={`${totalImages} peças`}
                      data-en={`${totalImages} assets`}
                      data-es={`${totalImages} piezas`}
                    >
                      {t(`${totalImages} peças`, `${totalImages} assets`, `${totalImages} piezas`)}
                    </div>
                    <div
                      className="text-[10px] text-neutral-400"
                      data-pt="Imagens Edição Avançada"
                      data-en="Advanced Edited Images"
                      data-es="Imágenes Edición Avanzada"
                    >
                      {t('Imagens Edição Avançada', 'Advanced Edited Images', 'Imágenes Edición Avanzada')}
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center gap-2.5">
                  <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400">
                    <Video className="w-4 h-4" />
                  </div>
                  <div>
                    <div
                      className="font-bold text-neutral-100 font-mono text-sm"
                      data-pt={`${totalVideos} vídeos`}
                      data-en={`${totalVideos} videos`}
                      data-es={`${totalVideos} videos`}
                    >
                      {t(`${totalVideos} vídeos`, `${totalVideos} videos`, `${totalVideos} videos`)}
                    </div>
                    <div
                      className="text-[10px] text-neutral-400"
                      data-pt="Vídeos Edição Avançada"
                      data-en="Advanced Edited Videos"
                      data-es="Videos Edición Avanzada"
                    >
                      {t('Vídeos Edição Avançada', 'Advanced Edited Videos', 'Videos Edición Avanzada')}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 text-xs text-neutral-300">
                <span
                  className="text-amber-400 font-semibold"
                  data-pt="Domínio Incluso: "
                  data-en="Domain Included: "
                  data-es="Dominio Incluido: "
                >
                  {t('Domínio Incluso: ', 'Domain Included: ', 'Dominio Incluido: ')}
                </span>
                <span
                  data-pt={currentPkg.domainIncluded + (currentAddon ? ` e ${currentAddon.extraDomains}` : '')}
                  data-en={currentPkg.domainIncluded_en + (currentAddon ? ` and ${currentAddon.extraDomains_en}` : '')}
                  data-es={currentPkg.domainIncluded_es + (currentAddon ? ` y ${currentAddon.extraDomains_es}` : '')}
                >
                  {t(
                    currentPkg.domainIncluded + (currentAddon ? ` e ${currentAddon.extraDomains}` : ''),
                    currentPkg.domainIncluded_en + (currentAddon ? ` and ${currentAddon.extraDomains_en}` : ''),
                    currentPkg.domainIncluded_es + (currentAddon ? ` y ${currentAddon.extraDomains_es}` : '')
                  )}
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3">
              <a
                href={CONTACT_INFO.instagramDirect}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleDirectAction}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all cursor-pointer text-decoration-none"
              >
                <Instagram className="w-4 h-4" />
                <span
                  data-pt="Enviar Proposta para o Direct"
                  data-en="Send Proposal to Direct"
                  data-es="Enviar Propuesta al Direct"
                >
                  {t(
                    'Enviar Proposta para o Direct',
                    'Send Proposal to Direct',
                    'Enviar Propuesta al Direct'
                  )}
                </span>
              </a>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleEmailAction}
                  className="py-2.5 px-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span
                    data-pt="Enviar por E-mail"
                    data-en="Send via Email"
                    data-es="Enviar por Correo Electrónico"
                  >
                    {t('Enviar por E-mail', 'Send via Email', 'Enviar por Correo Electrónico')}
                  </span>
                </button>

                <button
                  onClick={handleCopySummary}
                  className="py-2.5 px-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedSuccess ? (
                    <>
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                      <span
                        className="text-emerald-400"
                        data-pt="Copiado!"
                        data-en="Copied!"
                        data-es="¡Copiado!"
                      >
                        {t('Copiado!', 'Copied!', '¡Copiado!')}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-neutral-400" />
                      <span
                        data-pt="Copiar Resumo"
                        data-en="Copy Summary"
                        data-es="Copiar Resumen"
                      >
                        {t('Copiar Resumo', 'Copy Summary', 'Copiar Resumen')}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
