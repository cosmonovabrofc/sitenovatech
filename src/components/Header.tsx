import React, { useState } from 'react';
import { CosmoLogo } from './CosmoLogo';
import {
  Menu,
  X,
  MapPin,
  Moon,
  Sun,
  Sliders,
  Mail,
  Instagram,
  Youtube,
  Facebook,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/cosmoData';
import { useCosmoLanguage } from '../utils/i18n';

interface HeaderProps {
  isDarkMode?: boolean;
  onToggleTheme?: () => void;
  currentTheme?: 'neotech' | 'classic' | 'minimal';
  setTheme?: (theme: 'neotech' | 'classic' | 'minimal') => void;
  onNavigateToSimulator: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isDarkMode = true,
  onToggleTheme,
  currentTheme,
  setTheme,
  onNavigateToSimulator,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [internalDarkMode, setInternalDarkMode] = useState(true);
  const { currentLang, changeLanguage, t } = useCosmoLanguage();

  const effectiveDarkMode = onToggleTheme !== undefined ? isDarkMode : internalDarkMode;

  const handleToggle = () => {
    if (onToggleTheme) {
      onToggleTheme();
    } else if (setTheme) {
      const nextTheme = currentTheme === 'neotech' ? 'minimal' : 'neotech';
      setTheme(nextTheme);
    } else {
      setInternalDarkMode(!internalDarkMode);
    }
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-amber-500/20 bg-neutral-950/80 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20" style={{ gap: '20px' }}>
          {/* Logo */}
          <a href="#" className="flex items-center group flex-shrink-0">
            <CosmoLogo size="md" />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center" style={{ gap: '20px' }}>
            <a
              href="#dilemas"
              className="text-sm font-medium text-neutral-300 hover:text-amber-400 transition-colors"
              data-pt="Destravar Negócio"
              data-en="Unlock Business"
              data-es="Desbloquear Negocio"
            >
              {t('Destravar Negócio', 'Unlock Business', 'Desbloquear Negocio')}
            </a>
            <a
              href="#pacotes"
              className="text-sm font-medium text-neutral-300 hover:text-amber-400 transition-colors"
              data-pt="Pacotes Principais"
              data-en="Core Packages"
              data-es="Paquetes Principales"
            >
              {t('Pacotes Principais', 'Core Packages', 'Paquetes Principales')}
            </a>
            <a
              href="#simulador"
              className="text-sm font-medium text-neutral-300 hover:text-amber-400 transition-colors flex items-center gap-1.5"
            >
              <Sliders className="w-3.5 h-3.5 text-amber-400" />
              <span
                data-pt="Simulador"
                data-en="Simulator"
                data-es="Simulador"
              >
                {t('Simulador', 'Simulator', 'Simulador')}
              </span>
            </a>
            <a
              href="#contato"
              className="text-sm font-medium text-neutral-300 hover:text-amber-400 transition-colors"
              data-pt="Falar Conosco"
              data-en="Contact Us"
              data-es="Contáctenos"
            >
              {t('Falar Conosco', 'Contact Us', 'Contáctenos')}
            </a>
          </nav>

          {/* Right Action Group */}
          <div className="hidden lg:flex items-center" style={{ gap: '20px' }}>
            {/* Desktop Language Selector */}
            <div className="language-selector-desktop">
              <button
                type="button"
                onClick={() => changeLanguage('pt')}
                className={`lang-btn ${currentLang === 'pt' ? 'active-lang' : 'text-neutral-400 hover:text-neutral-200'}`}
                title="Português"
                data-pt="PT"
                data-en="PT"
                data-es="PT"
              >
                PT
              </button>
              <span className="text-neutral-600" data-pt="|" data-en="|" data-es="|">|</span>
              <button
                type="button"
                onClick={() => changeLanguage('en')}
                className={`lang-btn ${currentLang === 'en' ? 'active-lang' : 'text-neutral-400 hover:text-neutral-200'}`}
                title="English"
                data-pt="EN"
                data-en="EN"
                data-es="EN"
              >
                EN
              </button>
              <span className="text-neutral-600" data-pt="|" data-en="|" data-es="|">|</span>
              <button
                type="button"
                onClick={() => changeLanguage('es')}
                className={`lang-btn ${currentLang === 'es' ? 'active-lang' : 'text-neutral-400 hover:text-neutral-200'}`}
                title="Español"
                data-pt="ES"
                data-en="ES"
                data-es="ES"
              >
                ES
              </button>
            </div>

            {/* Minimalist Dark / Light Mode Toggle Button */}
            <button
              onClick={handleToggle}
              className="p-2.5 rounded-xl bg-neutral-900/90 hover:bg-neutral-800 text-neutral-300 hover:text-amber-400 border border-neutral-800 hover:border-amber-500/40 transition-all cursor-pointer shadow-sm flex items-center justify-center flex-shrink-0"
              title={
                effectiveDarkMode
                  ? t('Alternar para Modo Claro', 'Switch to Light Mode', 'Cambiar a Modo Claro')
                  : t('Alternar para Modo Escuro', 'Switch to Dark Mode', 'Cambiar a Modo Oscuro')
              }
              aria-label={
                effectiveDarkMode
                  ? t('Alternar para Modo Claro', 'Switch to Light Mode', 'Cambiar a Modo Claro')
                  : t('Alternar para Modo Escuro', 'Switch to Dark Mode', 'Cambiar a Modo Oscuro')
              }
            >
              {effectiveDarkMode ? (
                <Moon className="w-4 h-4 text-amber-400 transition-transform duration-200" />
              ) : (
                <Sun className="w-4 h-4 text-amber-400 transition-transform duration-200" />
              )}
            </button>

            {/* Official Google Profile Black Button */}
            <a
              href={CONTACT_INFO.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-100 border border-neutral-800 hover:border-amber-400/50 text-xs font-semibold shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98] flex-shrink-0"
              title={t('Acessar Perfil Oficial no Google', 'Visit Official Google Profile', 'Acceder al Perfil Oficial en Google')}
              aria-label={t('Acessar Perfil Oficial no Google', 'Visit Official Google Profile', 'Acceder al Perfil Oficial en Google')}
            >
              <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center p-0.5 shadow-sm flex-shrink-0">
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5">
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
              <span
                data-pt="Perfil no Google ↗"
                data-en="Google Profile ↗"
                data-es="Perfil en Google ↗"
              >
                {t('Perfil no Google ↗', 'Google Profile ↗', 'Perfil en Google ↗')}
              </span>
            </a>

            {/* Orange / Amber Simulator Button */}
            <button
              onClick={onNavigateToSimulator}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold text-xs tracking-wider uppercase hover:shadow-[0_0_20px_rgba(245,158,11,0.5)] transition-all transform hover:-translate-y-0.5 cursor-pointer flex-shrink-0"
              data-pt="SIMULAR MEU PLANO"
              data-en="SIMULATE MY PLAN"
              data-es="SIMULAR MI PLAN"
            >
              {t('SIMULAR MEU PLANO', 'SIMULATE MY PLAN', 'SIMULAR MI PLAN')}
            </button>
          </div>

          {/* Tablet & Mobile Actions Bar (< 1024px) */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={handleToggle}
              className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-amber-400 cursor-pointer"
              title={
                effectiveDarkMode
                  ? t('Alternar para Modo Claro', 'Switch to Light Mode', 'Cambiar a Modo Claro')
                  : t('Alternar para Modo Escuro', 'Switch to Dark Mode', 'Cambiar a Modo Oscuro')
              }
              aria-label={
                effectiveDarkMode
                  ? t('Alternar para Modo Claro', 'Switch to Light Mode', 'Cambiar a Modo Claro')
                  : t('Alternar para Modo Escuro', 'Switch to Dark Mode', 'Cambiar a Modo Oscuro')
              }
            >
              {effectiveDarkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <a
              href={CONTACT_INFO.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-neutral-900 border border-amber-500/30 text-amber-400"
              title={t('Acessar Perfil Oficial no Google', 'Visit Official Google Profile', 'Acceder al Perfil Oficial en Google')}
              aria-label={t('Acessar Perfil Oficial no Google', 'Visit Official Google Profile', 'Acceder al Perfil Oficial en Google')}
            >
              <MapPin className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white cursor-pointer"
              title={
                mobileMenuOpen
                  ? t('Fechar menu', 'Close menu', 'Cerrar menú')
                  : t('Abrir menu', 'Open menu', 'Abrir menú')
              }
              aria-label={
                mobileMenuOpen
                  ? t('Fechar menu', 'Close menu', 'Cerrar menú')
                  : t('Abrir menu', 'Open menu', 'Abrir menú')
              }
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Clean Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-neutral-800 bg-neutral-950/95 backdrop-blur-2xl px-4 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          {/* Mobile Language Selector */}
          <div className="language-selector-mobile">
            <button
              type="button"
              onClick={() => changeLanguage('pt')}
              className={`lang-btn ${currentLang === 'pt' ? 'active-lang' : 'text-neutral-400 hover:text-neutral-200'}`}
              title="Português"
              data-pt="PT"
              data-en="PT"
              data-es="PT"
            >
              PT
            </button>
            <span className="text-neutral-600" data-pt="|" data-en="|" data-es="|">|</span>
            <button
              type="button"
              onClick={() => changeLanguage('en')}
              className={`lang-btn ${currentLang === 'en' ? 'active-lang' : 'text-neutral-400 hover:text-neutral-200'}`}
              title="English"
              data-pt="EN"
              data-en="EN"
              data-es="EN"
            >
              EN
            </button>
            <span className="text-neutral-600" data-pt="|" data-en="|" data-es="|">|</span>
            <button
              type="button"
              onClick={() => changeLanguage('es')}
              className={`lang-btn ${currentLang === 'es' ? 'active-lang' : 'text-neutral-400 hover:text-neutral-200'}`}
              title="Español"
              data-pt="ES"
              data-en="ES"
              data-es="ES"
            >
              ES
            </button>
          </div>

          <div className="flex flex-col space-y-2 pt-1">
            <a
              href="#dilemas"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-nav-link px-3.5 py-3 rounded-xl text-sm font-semibold text-neutral-200 hover:bg-neutral-900 hover:text-amber-400 transition-colors"
              data-pt="🎯 Destravar Negócio"
              data-en="🎯 Unlock Business"
              data-es="🎯 Desbloquear Negocio"
            >
              {t('🎯 Destravar Negócio', '🎯 Unlock Business', '🎯 Desbloquear Negocio')}
            </a>
            <a
              href="#pacotes"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-nav-link px-3.5 py-3 rounded-xl text-sm font-semibold text-neutral-200 hover:bg-neutral-900 hover:text-amber-400 transition-colors"
              data-pt="📦 Pacotes Principais"
              data-en="📦 Core Packages"
              data-es="📦 Paquetes Principales"
            >
              {t('📦 Pacotes Principais', '📦 Core Packages', '📦 Paquetes Principales')}
            </a>
            <a
              href="#simulador"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-nav-link px-3.5 py-3 rounded-xl text-sm font-semibold text-neutral-200 hover:bg-neutral-900 hover:text-amber-400 transition-colors"
              data-pt="⚡ Simulador"
              data-en="⚡ Simulator"
              data-es="⚡ Simulador"
            >
              {t('⚡ Simulador', '⚡ Simulator', '⚡ Simulador')}
            </a>
            <a
              href="#contato"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-nav-link px-3.5 py-3 rounded-xl text-sm font-semibold text-neutral-200 hover:bg-neutral-900 hover:text-amber-400 transition-colors"
              data-pt="💬 Falar Conosco"
              data-en="💬 Contact Us"
              data-es="💬 Contáctenos"
            >
              {t('💬 Falar Conosco', '💬 Contact Us', '💬 Contáctenos')}
            </a>
          </div>

          {/* Social Icons & Google button */}
          <div className="pt-4 border-t border-neutral-800 space-y-3">
            <a
              href={CONTACT_INFO.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-neutral-900 border border-amber-500/40 text-neutral-100 font-semibold text-sm"
            >
              <span
                data-pt="Perfil no Google ↗"
                data-en="Google Profile ↗"
                data-es="Perfil en Google ↗"
              >
                {t('Perfil no Google ↗', 'Google Profile ↗', 'Perfil en Google ↗')}
              </span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateToSimulator();
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 font-bold text-xs uppercase tracking-wider cursor-pointer"
              data-pt="SIMULAR MEU PLANO"
              data-en="SIMULATE MY PLAN"
              data-es="SIMULAR MI PLAN"
            >
              {t('SIMULAR MEU PLANO', 'SIMULATE MY PLAN', 'SIMULAR MI PLAN')}
            </button>

            <div className="flex items-center justify-center gap-4 text-neutral-400 pt-2">
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-neutral-900 hover:text-amber-400"
                title="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={CONTACT_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-neutral-900 hover:text-amber-400"
                title="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={CONTACT_INFO.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-neutral-900 hover:text-amber-400"
                title="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="p-2 rounded-lg bg-neutral-900 hover:text-amber-400"
                title="E-mail"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
