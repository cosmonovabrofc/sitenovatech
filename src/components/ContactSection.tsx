import React, { useState } from 'react';
import {
  Mail,
  Instagram,
  Youtube,
  Facebook,
  ExternalLink,
  MessageSquare,
  Copy,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/cosmoData';
import { useCosmoLanguage } from '../utils/i18n';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { t } = useCosmoLanguage();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  return (
    <section id="contato" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span
              data-pt="Canal Aberto & Direto"
              data-en="Direct & Open Channel"
              data-es="Canal Abierto & Directo"
            >
              {t('Canal Aberto & Direto', 'Direct & Open Channel', 'Canal Abierto & Directo')}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-100 tracking-tight">
            <span
              data-pt="Bora Conversar? "
              data-en="Let's Talk? "
              data-es="¿Hablamos? "
            >
              {t('Bora Conversar? ', "Let's Talk? ", '¿Hablamos? ')}
            </span>
            <span
              className="gold-gradient-text font-['Cinzel',serif]"
              data-pt="Fala Direto com a Gente!"
              data-en="Talk Directly to Us!"
              data-es="¡Hable Directamente con Nosotros!"
            >
              {t(
                'Fala Direto com a Gente!',
                'Talk Directly to Us!',
                '¡Hable Directamente con Nosotros!'
              )}
            </span>
          </h2>
          <p
            className="mt-3 text-neutral-300 text-sm sm:text-base leading-relaxed"
            data-pt="Nada de formulários engessados que demoram 3 dias úteis para responder. Escolha a sua rede favorita, acesse nosso perfil oficial no Google ou mande uma mensagem direta no Direct."
            data-en="No rigid forms that take 3 business days to reply. Choose your favorite channel, view our official Google profile, or message us directly on Direct."
            data-es="Nada de formularios rígidos que tardan 3 días hábiles en responder. Elija su red favorita, acceda a nuestro perfil oficial en Google o envíenos un mensaje directo por Direct."
          >
            {t(
              'Nada de formulários engessados que demoram 3 dias úteis para responder. Escolha a sua rede favorita, acesse nosso perfil oficial no Google ou mande uma mensagem direta no Direct.',
              'No rigid forms that take 3 business days to reply. Choose your favorite channel, view our official Google profile, or message us directly on Direct.',
              'Nada de formularios rígidos que tardan 3 días hábiles en responder. Elija su red favorita, acceda a nuestro perfil oficial en Google o envíenos un mensaje directo por Direct.'
            )}
          </p>
        </div>

        {/* Top Feature: Official Google Profile Card */}
        <div className="mb-12 rounded-3xl bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 border-2 border-amber-500/50 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center p-3 shadow-lg flex-shrink-0">
                <svg viewBox="0 0 24 24" className="w-10 h-10">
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

              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-blue-500/20 text-blue-300 font-bold uppercase"
                    data-pt="Verificado Oficial Google"
                    data-en="Google Officially Verified"
                    data-es="Verificado Oficial Google"
                  >
                    {t('Verificado Oficial Google', 'Google Officially Verified', 'Verificado Oficial Google')}
                  </span>
                  <span
                    className="text-amber-400 text-xs font-semibold"
                    data-pt="★ 5.0 no Google"
                    data-en="★ 5.0 on Google"
                    data-es="★ 5.0 en Google"
                  >
                    {t('★ 5.0 no Google', '★ 5.0 on Google', '★ 5.0 en Google')}
                  </span>
                </div>
                <h3
                  className="text-xl sm:text-2xl font-bold text-neutral-100 mt-1"
                  data-pt="Perfil Oficial da Cosmo Nova Tech no Google"
                  data-en="Cosmo Nova Tech Official Profile on Google"
                  data-es="Perfil Oficial de Cosmo Nova Tech en Google"
                >
                  {t(
                    'Perfil Oficial da Cosmo Nova Tech no Google',
                    'Cosmo Nova Tech Official Profile on Google',
                    'Perfil Oficial de Cosmo Nova Tech en Google'
                  )}
                </h3>
                <p
                  className="text-xs text-neutral-300 mt-1"
                  data-pt="Veja nossa localização, fotos atualizadas, rotas e avaliações diretamente no ecossistema Google."
                  data-en="View our location, updated photos, directions, and reviews directly on the Google ecosystem."
                  data-es="Vea nuestra ubicación, fotos actualizadas, rutas y reseñas directamente en el ecosistema Google."
                >
                  {t(
                    'Veja nossa localização, fotos atualizadas, rotas e avaliações diretamente no ecossistema Google.',
                    'View our location, updated photos, directions, and reviews directly on the Google ecosystem.',
                    'Vea nuestra ubicación, fotos actualizadas, rutas y reseñas directamente en el ecosistema Google.'
                  )}
                </p>
              </div>
            </div>

            <a
              href={CONTACT_INFO.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto px-6 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-[0_0_25px_rgba(245,158,11,0.4)] transition-all flex-shrink-0"
            >
              <span
                data-pt="Acessar Perfil no Google"
                data-en="Access Google Profile"
                data-es="Acceder al Perfil en Google"
              >
                {t('Acessar Perfil no Google', 'Access Google Profile', 'Acceder al Perfil en Google')}
              </span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Contact Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {/* Instagram */}
          <a
            href={CONTACT_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl bg-neutral-900/70 border border-neutral-800 hover:border-pink-500/50 hover:bg-neutral-900 transition-all flex flex-col justify-between group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 rounded-xl bg-pink-500/10 text-pink-400 group-hover:scale-110 transition-transform">
                <Instagram className="w-6 h-6" />
              </div>
              <ExternalLink className="w-4 h-4 text-neutral-500 group-hover:text-pink-400" />
            </div>
            <div>
              <span
                className="text-xs text-neutral-400 font-mono"
                data-pt="Instagram"
                data-en="Instagram"
                data-es="Instagram"
              >
                Instagram
              </span>
              <div className="text-base font-bold text-neutral-100 mt-0.5">
                {CONTACT_INFO.instagramHandle}
              </div>
              <p
                className="text-[11px] text-neutral-400 mt-1"
                data-pt="Acompanhe as novidades e bastidores."
                data-en="Follow news and behind the scenes."
                data-es="Siga las novedades y entretelones."
              >
                {t(
                  'Acompanhe as novidades e bastidores.',
                  'Follow news and behind the scenes.',
                  'Siga las novedades y entretelones.'
                )}
              </p>
            </div>
          </a>

          {/* Facebook */}
          <a
            href={CONTACT_INFO.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl bg-neutral-900/70 border border-neutral-800 hover:border-blue-500/50 hover:bg-neutral-900 transition-all flex flex-col justify-between group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform">
                <Facebook className="w-6 h-6" />
              </div>
              <ExternalLink className="w-4 h-4 text-neutral-500 group-hover:text-blue-400" />
            </div>
            <div>
              <span
                className="text-xs text-neutral-400 font-mono"
                data-pt="Facebook"
                data-en="Facebook"
                data-es="Facebook"
              >
                Facebook
              </span>
              <div className="text-base font-bold text-neutral-100 mt-0.5">
                {CONTACT_INFO.facebookHandle}
              </div>
              <p
                className="text-[11px] text-neutral-400 mt-1"
                data-pt="Página oficial da Cosmo Nova Tech."
                data-en="Cosmo Nova Tech official page."
                data-es="Página oficial de Cosmo Nova Tech."
              >
                {t(
                  'Página oficial da Cosmo Nova Tech.',
                  'Cosmo Nova Tech official page.',
                  'Página oficial de Cosmo Nova Tech.'
                )}
              </p>
            </div>
          </a>

          {/* YouTube */}
          <a
            href={CONTACT_INFO.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl bg-neutral-900/70 border border-neutral-800 hover:border-red-500/50 hover:bg-neutral-900 transition-all flex flex-col justify-between group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 rounded-xl bg-red-500/10 text-red-400 group-hover:scale-110 transition-transform">
                <Youtube className="w-6 h-6" />
              </div>
              <ExternalLink className="w-4 h-4 text-neutral-500 group-hover:text-red-400" />
            </div>
            <div>
              <span
                className="text-xs text-neutral-400 font-mono"
                data-pt="YouTube"
                data-en="YouTube"
                data-es="YouTube"
              >
                YouTube
              </span>
              <div className="text-base font-bold text-neutral-100 mt-0.5">
                {CONTACT_INFO.youtubeHandle}
              </div>
              <p
                className="text-[11px] text-neutral-400 mt-1"
                data-pt="Vídeos, análises e Shorts dinâmicos."
                data-en="Videos, analyses, and dynamic Shorts."
                data-es="Videos, análisis y Shorts dinámicos."
              >
                {t(
                  'Vídeos, análises e Shorts dinâmicos.',
                  'Videos, analyses, and dynamic Shorts.',
                  'Videos, análisis y Shorts dinámicos.'
                )}
              </p>
            </div>
          </a>

          {/* E-mail */}
          <div className="p-5 rounded-2xl bg-neutral-900/70 border border-neutral-800 hover:border-amber-500/50 hover:bg-neutral-900 transition-all flex flex-col justify-between group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <button
                onClick={handleCopyEmail}
                className="text-neutral-400 hover:text-amber-400 p-1 cursor-pointer"
                title={t('Copiar e-mail', 'Copy email', 'Copiar correo electrónico')}
                aria-label={t('Copiar e-mail', 'Copy email', 'Copiar correo electrónico')}
              >
                {copiedEmail ? (
                  <span
                    className="text-[10px] text-emerald-400 font-bold"
                    data-pt="Copiado!"
                    data-en="Copied!"
                    data-es="¡Copiado!"
                  >
                    {t('Copiado!', 'Copied!', '¡Copiado!')}
                  </span>
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            <div>
              <span
                className="text-xs text-neutral-400 font-mono"
                data-pt="E-mail Comercial"
                data-en="Commercial Email"
                data-es="Correo Comercial"
              >
                {t('E-mail Comercial', 'Commercial Email', 'Correo Comercial')}
              </span>
              <div className="text-sm font-bold text-neutral-100 mt-0.5 break-all">
                {CONTACT_INFO.email}
              </div>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-[11px] text-amber-400 hover:underline mt-1 inline-block"
                data-pt="Enviar mensagem direta &rarr;"
                data-en="Send direct message &rarr;"
                data-es="Enviar mensaje directo &rarr;"
              >
                {t(
                  'Enviar mensagem direta &rarr;',
                  'Send direct message &rarr;',
                  'Enviar mensaje directo &rarr;'
                )}
              </a>
            </div>
          </div>
        </div>

        {/* Bloco de Perfil e Autoridade Especialista */}
        <div className="perfil-autoridade-card max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-xl">
          {/* Coluna A (Imagem) */}
          <div className="perfil-autoridade-col-img flex-shrink-0 flex items-center justify-center">
            <img
              src="/assets/foto-perfil.jpg"
              className="perfil-autoridade-img"
              alt="Erick Lysander - Especialista Cosmo Nova Tech"
              onError={(e) => {
                // Fallback to avatar placeholder if image fails
                const target = e.currentTarget;
                target.src = '/assets/logo.png';
                target.classList.add('p-8', 'bg-neutral-900', 'object-contain');
              }}
            />
          </div>

          {/* Coluna B (Texto e Informações) */}
          <div className="perfil-autoridade-col-info flex flex-col justify-center space-y-3">
            <h3
              className="perfil-autoridade-nome font-['Cinzel',serif]"
              data-pt="Erick Lysander"
              data-en="Erick Lysander"
              data-es="Erick Lysander"
            >
              Erick Lysander
            </h3>
            <p
              className="perfil-autoridade-cargo"
              data-pt="Especialista em Soluções Digitais Híbridas"
              data-en="Hybrid Digital Solutions Specialist"
              data-es="Especialista en Soluciones Digitales Híbridas"
            >
              {t(
                'Especialista em Soluções Digitais Híbridas',
                'Hybrid Digital Solutions Specialist',
                'Especialista en Soluciones Digitales Híbridas'
              )}
            </p>
            <p
              className="perfil-autoridade-desc"
              data-pt="Estrategista focado em destravar os gargalos comerciais e estruturar a presença digital modular do seu negócio."
              data-en="Strategist focused on unlocking commercial bottlenecks and structuring your business's modular digital presence."
              data-es="Estratega enfocado en desbloquear cuellos de botella comerciales y estructurar la presencia digital modular de su negocio."
            >
              {t(
                'Estrategista focado em destravar os gargalos comerciais e estruturar a presença digital modular do seu negócio.',
                "Strategist focused on unlocking commercial bottlenecks and structuring your business's modular digital presence.",
                'Estratega enfocado en desbloquear cuellos de botella comerciales y estructurar la presencia digital modular de su negocio.'
              )}
            </p>
            <div className="perfil-autoridade-contato pt-2">
              <a
                href="https://wa.me/5543996903923"
                className="contato-link-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                data-pt="WhatsApp Comercial: (43) 9 9690-3923"
                data-en="Commercial WhatsApp: (43) 9 9690-3923"
                data-es="WhatsApp Comercial: (43) 9 9690-3923"
              >
                {t(
                  'WhatsApp Comercial: (43) 9 9690-3923',
                  'Commercial WhatsApp: (43) 9 9690-3923',
                  'WhatsApp Comercial: (43) 9 9690-3923'
                )}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
