import React from 'react';
import { CosmoLogo } from './CosmoLogo';
import {
  Instagram,
  Youtube,
  Facebook,
  Mail,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/cosmoData';
import { useCosmoLanguage } from '../utils/i18n';

export const Footer: React.FC = () => {
  const { t } = useCosmoLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-900 bg-neutral-950 text-neutral-400 text-xs py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-neutral-900">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <CosmoLogo size="md" />
            <p
              className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-sm"
              data-pt="Engenharia de presença digital, Google Empresa otimizado, mídias com Edição Avançada e tração comercial modular para pequenas e médias empresas (PMEs)."
              data-en="Digital presence engineering, optimized Google Business, media with Advanced Editing, and modular commercial traction for SMBs."
              data-es="Ingeniería de presencia digital, Google Empresa optimizado, medios con Edición Avanzada y tracción comercial modular para PYMEs."
            >
              {t(
                'Engenharia de presença digital, Google Empresa otimizado, mídias com Edição Avançada e tração comercial modular para pequenas e médias empresas (PMEs).',
                'Digital presence engineering, optimized Google Business, media with Advanced Editing, and modular commercial traction for SMBs.',
                'Ingeniería de presencia digital, Google Empresa optimizado, medios con Edición Avanzada y tracción comercial modular para PYMEs.'
              )}
            </p>
            <div className="flex items-center gap-3 pt-2 text-neutral-400">
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-neutral-900 hover:text-amber-400 hover:bg-neutral-800 transition-all"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={CONTACT_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-neutral-900 hover:text-amber-400 hover:bg-neutral-800 transition-all"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={CONTACT_INFO.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-neutral-900 hover:text-amber-400 hover:bg-neutral-800 transition-all"
                title="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="p-2 rounded-lg bg-neutral-900 hover:text-amber-400 hover:bg-neutral-800 transition-all"
                title="E-mail"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4
              className="text-neutral-100 font-bold uppercase tracking-wider text-xs font-mono"
              data-pt="Navegação Direta"
              data-en="Direct Navigation"
              data-es="Navegación Directa"
            >
              {t('Navegação Direta', 'Direct Navigation', 'Navegación Directa')}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="#dilemas"
                  className="hover:text-amber-400 transition-colors"
                  data-pt="Destravar Negócio (5 Dilemas)"
                  data-en="Unlock Business (5 Dilemmas)"
                  data-es="Desbloquear Negocio (5 Dilemas)"
                >
                  {t(
                    'Destravar Negócio (5 Dilemas)',
                    'Unlock Business (5 Dilemmas)',
                    'Desbloquear Negocio (5 Dilemas)'
                  )}
                </a>
              </li>
              <li>
                <a
                  href="#pacotes"
                  className="hover:text-amber-400 transition-colors"
                  data-pt="Pacotes Principais (3 Meses)"
                  data-en="Core Packages (3 Months)"
                  data-es="Paquetes Principales (3 Meses)"
                >
                  {t(
                    'Pacotes Principais (3 Meses)',
                    'Core Packages (3 Months)',
                    'Paquetes Principales (3 Meses)'
                  )}
                </a>
              </li>
              <li>
                <a
                  href="#simulador"
                  className="hover:text-amber-400 transition-colors"
                  data-pt="Calculadora & Simulador Interativo"
                  data-en="Interactive Calculator & Simulator"
                  data-es="Calculadora y Simulador Interactivo"
                >
                  {t(
                    'Calculadora & Simulador Interativo',
                    'Interactive Calculator & Simulator',
                    'Calculadora y Simulador Interactivo'
                  )}
                </a>
              </li>
              <li>
                <a
                  href="#google-empresa"
                  className="hover:text-amber-400 transition-colors"
                  data-pt="Google Empresa & Canais"
                  data-en="Google Business & Channels"
                  data-es="Google Empresa y Canales"
                >
                  {t(
                    'Google Empresa & Canais',
                    'Google Business & Channels',
                    'Google Empresa y Canales'
                  )}
                </a>
              </li>
              <li>
                <a
                  href="#indicacao"
                  className="hover:text-amber-400 transition-colors"
                  data-pt="Programa de Indicação (R$ 25 OFF)"
                  data-en="Referral Program (R$ 25 OFF)"
                  data-es="Programa de Referidos (R$ 25 OFF)"
                >
                  {t(
                    'Programa de Indicação (R$ 25 OFF)',
                    'Referral Program (R$ 25 OFF)',
                    'Programa de Referidos (R$ 25 OFF)'
                  )}
                </a>
              </li>
            </ul>
          </div>

          {/* Google Profile Card & Contact */}
          <div className="md:col-span-4 space-y-3">
            <h4
              className="text-neutral-100 font-bold uppercase tracking-wider text-xs font-mono"
              data-pt="Localização & Verificação"
              data-en="Location & Verification"
              data-es="Ubicación y Verificación"
            >
              {t('Localização & Verificação', 'Location & Verification', 'Ubicación y Verificación')}
            </h4>
            <div className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-2">
              <div className="flex items-center gap-2 text-neutral-200 font-semibold">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span
                  data-pt="Perfil Oficial no Google"
                  data-en="Official Google Profile"
                  data-es="Perfil Oficial en Google"
                >
                  {t('Perfil Oficial no Google', 'Official Google Profile', 'Perfil Oficial en Google')}
                </span>
              </div>
              <p
                className="text-[11px] text-neutral-400 leading-snug"
                data-pt="Consulte horários, rotas e avaliações 5 estrelas diretamente no ecossistema do Google."
                data-en="Check hours, directions, and 5-star reviews directly within Google's ecosystem."
                data-es="Consulte horarios, rutas y opiniones 5 estrellas directamente en Google."
              >
                {t(
                  'Consulte horários, rotas e avaliações 5 estrelas diretamente no ecossistema do Google.',
                  "Check hours, directions, and 5-star reviews directly within Google's ecosystem.",
                  'Consulte horarios, rutas y opiniones 5 estrellas directamente en Google.'
                )}
              </p>
              <a
                href={CONTACT_INFO.googleProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-semibold pt-1"
              >
                <span
                  data-pt="Acessar Google Empresa"
                  data-en="Open Google Business"
                  data-es="Acceder a Google Empresa"
                >
                  {t('Acessar Google Empresa', 'Open Google Business', 'Acceder a Google Empresa')}
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          <div
            data-pt={`© ${year} Cosmo Nova Tech. Todos os direitos reservados.`}
            data-en={`© ${year} Cosmo Nova Tech. All rights reserved.`}
            data-es={`© ${year} Cosmo Nova Tech. Todos los derechos reservados.`}
          >
            {t(
              `© ${year} Cosmo Nova Tech. Todos os direitos reservados.`,
              `© ${year} Cosmo Nova Tech. All rights reserved.`,
              `© ${year} Cosmo Nova Tech. Todos los derechos reservados.`
            )}
          </div>
          <div className="flex items-center gap-4">
            <span
              data-pt="Soberania Digital para PMEs"
              data-en="Digital Sovereignty for SMBs"
              data-es="Soberanía Digital para PYMEs"
            >
              {t('Soberania Digital para PMEs', 'Digital Sovereignty for SMBs', 'Soberanía Digital para PYMEs')}
            </span>
            <span data-pt="•" data-en="•" data-es="•">•</span>
            <span
              data-pt="Sem Letrinhas Miúdas"
              data-en="No Fine Print"
              data-es="Sin Letra Chica"
            >
              {t('Sem Letrinhas Miúdas', 'No Fine Print', 'Sin Letra Chica')}
            </span>
            <span data-pt="•" data-en="•" data-es="•">•</span>
            <span
              className="text-amber-400/80"
              data-pt="Ciclo Trimestral Fechado"
              data-en="Closed Quarterly Cycle"
              data-es="Ciclo Trimestral Cerrado"
            >
              {t('Ciclo Trimestral Fechado', 'Closed Quarterly Cycle', 'Ciclo Trimestral Cerrado')}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
