import React, { useState } from 'react';
import { Header } from './components/Header';
import { DilemmaHero } from './components/DilemmaHero';
import { PackagesSection } from './components/PackagesSection';
import { InteractiveSimulator } from './components/InteractiveSimulator';
import { MethodologyShowcase } from './components/MethodologyShowcase';
import { ReferralProgram } from './components/ReferralProgram';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CONTACT_INFO } from './data/cosmoData';
import { X } from 'lucide-react';
import { useCosmoLanguage } from './utils/i18n';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [showReferralBanner, setShowReferralBanner] = useState<boolean>(true);
  const [selectedPackageId, setSelectedPackageId] = useState<'pulso' | 'sinergia' | 'premium'>('sinergia');
  const [selectedAddonId, setSelectedAddonId] = useState<'nenhum' | 'impulso' | 'convergencia' | 'horizonte'>('nenhum');

  const { t } = useCosmoLanguage();

  const handleSelectPackageForSimulation = (packageId: 'pulso' | 'sinergia' | 'premium', addonId?: 'impulso' | 'convergencia' | 'horizonte') => {
    setSelectedPackageId(packageId);
    if (addonId) {
      setSelectedAddonId(addonId);
    }
  };

  const handleNavigateToSimulator = () => {
    const el = document.getElementById('simulador');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'theme-neotech bg-[var(--bg-primary,#07090e)] text-[var(--text-main,#f8fafc)]' : 'light-mode bg-[#f9f9f9] text-[#1a1a1a]'}`}>
      {/* Top Banner: Referral Promotion with Close (X) button */}
      {showReferralBanner && (
        <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 text-neutral-950 py-2 px-4 text-center text-xs font-bold tracking-wide relative">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap pr-8">
            <span
              data-pt="🎁 PROGRAMA DE INDICAÇÃO:"
              data-en="🎁 REFERRAL PROGRAM:"
              data-es="🎁 PROGRAMA DE REFERIDOS:"
            >
              {t('🎁 PROGRAMA DE INDICAÇÃO:', '🎁 REFERRAL PROGRAM:', '🎁 PROGRAMA DE REFERIDOS:')}
            </span>
            <span
              className="font-normal text-neutral-900"
              data-pt="Ganhe 1 atualização trimestral gratuita a cada amigo indicado + R$ 25 OFF imediato para ele!"
              data-en="Get 1 free quarterly update for every referred friend + R$ 25 instant OFF for them!"
              data-es="¡Gane 1 actualización trimestral gratis por cada amigo referido + R$ 25 OFF inmediato para él!"
            >
              {t(
                'Ganhe 1 atualização trimestral gratuita a cada amigo indicado + R$ 25 OFF imediato para ele!',
                'Get 1 free quarterly update for every referred friend + R$ 25 instant OFF for them!',
                '¡Gane 1 actualización trimestral gratis por cada amigo referido + R$ 25 OFF inmediato para él!'
              )}
            </span>
            <a
              href="#indicacao"
              className="underline hover:text-black font-extrabold ml-1 cursor-pointer"
              data-pt="Saiba mais &rarr;"
              data-en="Learn more &rarr;"
              data-es="Saber más &rarr;"
            >
              {t('Saiba mais &rarr;', 'Learn more &rarr;', 'Saber más &rarr;')}
            </a>
          </div>
          <button
            onClick={() => setShowReferralBanner(false)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-neutral-950 hover:bg-black/15 rounded-md transition-colors cursor-pointer"
            title={t('Fechar aviso', 'Close banner', 'Cerrar aviso')}
            aria-label={t('Fechar banner', 'Close banner', 'Cerrar aviso')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header with Navigation and Mode Switcher */}
      <Header
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
        onNavigateToSimulator={handleNavigateToSimulator}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. First Fold: Dynamic Practical Dilemma Selector */}
        <DilemmaHero onSelectPackageForSimulation={handleSelectPackageForSimulation} />

        {/* 2. Google Empresa & YouTube Methodology Showcase */}
        <MethodologyShowcase />

        {/* 3. Core Packages & Modular Add-ons */}
        <PackagesSection onSelectPackage={handleSelectPackageForSimulation} />

        {/* 4. Interactive Live Simulator & Deliverables Builder */}
        <InteractiveSimulator
          selectedPackageId={selectedPackageId}
          setSelectedPackageId={setSelectedPackageId}
          selectedAddonId={selectedAddonId}
          setSelectedAddonId={setSelectedAddonId}
        />

        {/* 5. Referral Program */}
        <ReferralProgram />

        {/* 6. Contact Section with Google Profile, Instagram, Facebook, YouTube and Email */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Google Profile Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <a
          href={CONTACT_INFO.googleProfile}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3.5 rounded-full bg-neutral-900 border-2 border-amber-500 text-amber-400 shadow-xl hover:scale-110 transition-transform flex items-center justify-center cursor-pointer"
          title={t('Ver Perfil Oficial no Google', 'View Official Google Profile', 'Ver Perfil Oficial en Google')}
          aria-label={t('Ver Perfil Oficial no Google', 'View Official Google Profile', 'Ver Perfil Oficial en Google')}
        >
          <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center p-0.5 shadow-sm">
            <svg viewBox="0 0 24 24" className="w-4 h-4">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
              />
            </svg>
          </div>
        </a>
      </div>
    </div>
  );
}
