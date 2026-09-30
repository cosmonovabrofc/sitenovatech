import React, { useState } from 'react';
import {
  Gift,
  Users,
  CheckCircle2,
  Copy,
  Share2,
  Check,
} from 'lucide-react';
import { useCosmoLanguage } from '../utils/i18n';
import { CONTACT_INFO } from '../data/cosmoData';

export const ReferralProgram: React.FC = () => {
  const [friendsCount, setFriendsCount] = useState<number>(2);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const { t } = useCosmoLanguage();

  const freeUpdatesEarned = Math.min(4, friendsCount);
  const totalDiscountGiven = friendsCount * 25;

  const referralShareTextPt = `Fala, amigo! Dá uma olhada no trabalho da Cosmo Nova Tech pra colocar seu negócio no topo do Google e do YouTube. Usando minha indicação você ganha R$ 25 de desconto no seu plano: https://share.google/a8VHGME1kglpjCqeL`;
  const referralShareTextEn = `Hey friend! Check out Cosmo Nova Tech's work to put your business at the top of Google and YouTube. With my referral, you get R$ 25 off your plan: https://share.google/a8VHGME1kglpjCqeL`;
  const referralShareTextEs = `¡Hola amigo! Mira el trabajo de Cosmo Nova Tech para posicionar tu negocio en la cima de Google y YouTube. Con mi recomendación ganas R$ 25 de descuento en tu plan: https://share.google/a8VHGME1kglpjCqeL`;

  const getShareText = () => t(referralShareTextPt, referralShareTextEn, referralShareTextEs);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(getShareText());
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  const handleShareDirect = () => {
    try {
      navigator.clipboard.writeText(getShareText());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    } catch (e) {
      // clipboard fallback
    }
  };

  return (
    <section id="indicacao" className="py-20 relative bg-neutral-900/40 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 border border-amber-500/40 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          {/* Subtle gold glow behind */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Rules & Warm Pitch */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
                <Gift className="w-3.5 h-3.5 text-amber-400" />
                <span
                  data-pt="Programa de Indicação Direta"
                  data-en="Direct Referral Program"
                  data-es="Programa de Referidos Directos"
                >
                  {t(
                    'Programa de Indicação Direta',
                    'Direct Referral Program',
                    'Programa de Referidos Directos'
                  )}
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-100 tracking-tight leading-tight">
                <span
                  data-pt="Ajude um parceiro a crescer e "
                  data-en="Help a partner grow and "
                  data-es="Ayude a un socio a crecer y "
                >
                  {t('Ajude um parceiro a crescer e ', 'Help a partner grow and ', 'Ayude a un socio a crecer y ')}
                </span>
                <span
                  className="gold-gradient-text font-['Cinzel',serif]"
                  data-pt="ganhe rodadas gratuitas"
                  data-en="earn free rounds"
                  data-es="gane rondas gratuitas"
                >
                  {t('ganhe rodadas gratuitas', 'earn free rounds', 'gane rondas gratuitas')}
                </span>{' '}
                <span
                  data-pt="para o seu negócio."
                  data-en="for your business."
                  data-es="para su negocio."
                >
                  {t('para o seu negócio.', 'for your business.', 'para su negocio.')}
                </span>
              </h2>

              <p
                className="text-sm sm:text-base text-neutral-300 leading-relaxed"
                data-pt="Aqui a gente valoriza quem joga junto. Se você conhece outro empresário que está invisível na internet ou gastando rios de dinheiro à toa com agência, convide ele pra Cosmo Nova Tech!"
                data-en="We value partners who build together. If you know another business owner who is invisible online or wasting money on traditional agencies, invite them to Cosmo Nova Tech!"
                data-es="Aquí valoramos a quienes crecen juntos. Si conoce a otro empresario invisible en internet o gastando dinero de más en agencias, ¡invítelo a Cosmo Nova Tech!"
              >
                {t(
                  'Aqui a gente valoriza quem joga junto. Se você conhece outro empresário que está invisível na internet ou gastando rios de dinheiro à toa com agência, convide ele pra Cosmo Nova Tech!',
                  'We value partners who build together. If you know another business owner who is invisible online or wasting money on traditional agencies, invite them to Cosmo Nova Tech!',
                  'Aquí valoramos a quienes crecen juntos. Si conoce a otro empresario invisible en internet o gastando dinero de más en agencias, ¡invítelo a Cosmo Nova Tech!'
                )}
              </p>

              {/* The 2-Way Benefit Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-neutral-950/80 border border-amber-500/30 space-y-2">
                  <div className="text-xs font-mono uppercase text-amber-400 font-bold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <span
                      data-pt="Para o amigo indicado:"
                      data-en="For the referred friend:"
                      data-es="Para el amigo referido:"
                    >
                      {t('Para o amigo indicado:', 'For the referred friend:', 'Para el amigo referido:')}
                    </span>
                  </div>
                  <div className="text-2xl font-black text-emerald-400 font-mono">
                    R$ 25 OFF
                  </div>
                  <p
                    className="text-xs text-neutral-300 leading-relaxed"
                    data-pt="Desconto imediato e garantido na primeira contratação do ciclo trimestral dele."
                    data-en="Instant guaranteed discount on their first 3-month quarterly contract."
                    data-es="Descuento inmediato y garantizado en la primera contratación de su ciclo trimestral."
                  >
                    {t(
                      'Desconto imediato e garantido na primeira contratação do ciclo trimestral dele.',
                      'Instant guaranteed discount on their first 3-month quarterly contract.',
                      'Descuento inmediato y garantizado en la primera contratación de su ciclo trimestral.'
                    )}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-neutral-950/80 border border-amber-500/30 space-y-2">
                  <div className="text-xs font-mono uppercase text-amber-400 font-bold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <span
                      data-pt="Para você que indicou:"
                      data-en="For you who referred:"
                      data-es="Para usted que refirió:"
                    >
                      {t('Para você que indicou:', 'For you who referred:', 'Para usted que refirió:')}
                    </span>
                  </div>
                  <div
                    className="text-xl font-black text-amber-300 font-['Cinzel',serif]"
                    data-pt="1 Trimestre Grátis"
                    data-en="1 Free Quarter"
                    data-es="1 Trimestre Gratis"
                  >
                    {t('1 Trimestre Grátis', '1 Free Quarter', '1 Trimestre Gratis')}
                  </div>
                  <p
                    className="text-xs text-neutral-300 leading-relaxed"
                    data-pt="A cada novo cliente pagante que você indica, você ganha 1 atualização trimestral gratuita (até 4 benefícios por ano!)."
                    data-en="For every paying client you refer, you earn 1 free quarterly update (up to 4 per year!)."
                    data-es="Por cada nuevo cliente de pago que refiera, gana 1 actualización trimestral gratuita (¡hasta 4 al año!)."
                  >
                    {t(
                      'A cada novo cliente pagante que você indica, você ganha 1 atualização trimestral gratuita (até 4 benefícios por ano!).',
                      'For every paying client you refer, you earn 1 free quarterly update (up to 4 per year!).',
                      'Por cada nuevo cliente de pago que refiera, gana 1 actualización trimestral gratuita (¡hasta 4 al año!).'
                    )}
                  </p>
                </div>
              </div>

              {/* Transparency bullet */}
              <div className="text-[11px] text-neutral-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span
                  data-pt="Regra transparente: o benefício é liberado assim que o cliente indicado contrata e efetua o pagamento. Sem pegadinhas nem esquema de afiliados complicados."
                  data-en="Transparent rule: benefit is unlocked once the referred client completes contract and payment. No hidden catches or tricky affiliate schemes."
                  data-es="Regla transparente: el beneficio se libera tan pronto el cliente referido contrata y efectúa el pago. Sin trampas ni esquemas de afiliados."
                >
                  {t(
                    'Regra transparente: o benefício é liberado assim que o cliente indicado contrata e efetua o pagamento. Sem pegadinhas nem esquema de afiliados complicados.',
                    'Transparent rule: benefit is unlocked once the referred client completes contract and payment. No hidden catches or tricky affiliate schemes.',
                    'Regla transparente: el beneficio se libera tan pronto el cliente referido contrata y efectúa el pago. Sin trampas ni esquemas de afiliados.'
                  )}
                </span>
              </div>
            </div>

            {/* Right Column: Interactive Indication Calculator */}
            <div className="lg:col-span-5 bg-neutral-950/90 p-6 sm:p-8 rounded-2xl border border-neutral-800 shadow-xl space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400 uppercase">
                  <Users className="w-4 h-4" />
                  <span
                    data-pt="Simulador de Recompensas"
                    data-en="Rewards Simulator"
                    data-es="Simulador de Recompensas"
                  >
                    {t('Simulador de Recompensas', 'Rewards Simulator', 'Simulador de Recompensas')}
                  </span>
                </div>
                <span
                  className="text-xs text-neutral-400"
                  data-pt="PMEs Parceiras"
                  data-en="Partner SMBs"
                  data-es="PYMEs Socias"
                >
                  {t('PMEs Parceiras', 'Partner SMBs', 'PYMEs Socias')}
                </span>
              </div>

              {/* Slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-baseline">
                  <label
                    className="text-xs text-neutral-300 font-medium"
                    data-pt="Quantos amigos empresários você vai indicar?"
                    data-en="How many fellow business owners will you refer?"
                    data-es="¿Cuántos amigos empresarios va a referir?"
                  >
                    {t(
                      'Quantos amigos empresários você vai indicar?',
                      'How many fellow business owners will you refer?',
                      '¿Cuántos amigos empresarios va a referir?'
                    )}
                  </label>
                  <span
                    className="text-xl font-bold font-mono text-amber-400"
                    data-pt={`${friendsCount} amigos`}
                    data-en={`${friendsCount} friends`}
                    data-es={`${friendsCount} amigos`}
                  >
                    {friendsCount} {t('amigos', 'friends', 'amigos')}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="4"
                  value={friendsCount}
                  onChange={(e) => setFriendsCount(parseInt(e.target.value))}
                  className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  aria-label={t('Selecionar quantidade de indicações', 'Select number of referrals', 'Seleccionar cantidad de recomendaciones')}
                />
                <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
                  <span data-pt="1" data-en="1" data-es="1">1</span>
                  <span data-pt="2" data-en="2" data-es="2">2</span>
                  <span data-pt="3" data-en="3" data-es="3">3</span>
                  <span
                    data-pt="4 (limite anual)"
                    data-en="4 (annual cap)"
                    data-es="4 (límite anual)"
                  >
                    {t('4 (limite anual)', '4 (annual cap)', '4 (límite anual)')}
                  </span>
                </div>
              </div>

              {/* Reward Outcome Box */}
              <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span
                    className="text-neutral-400"
                    data-pt="Atualizações Gratuitas Ganhas:"
                    data-en="Free Updates Earned:"
                    data-es="Actualizaciones Gratuitas Ganadas:"
                  >
                    {t('Atualizações Gratuitas Ganhas:', 'Free Updates Earned:', 'Actualizaciones Gratuitas Ganadas:')}
                  </span>
                  <span
                    className="font-bold text-amber-300 font-mono text-sm"
                    data-pt={`${freeUpdatesEarned} ${freeUpdatesEarned === 1 ? 'trimestre' : 'trimestres'}`}
                    data-en={`${freeUpdatesEarned} ${freeUpdatesEarned === 1 ? 'quarter' : 'quarters'}`}
                    data-es={`${freeUpdatesEarned} ${freeUpdatesEarned === 1 ? 'trimestre' : 'trimestres'}`}
                  >
                    {freeUpdatesEarned} {freeUpdatesEarned === 1 ? t('trimestre', 'quarter', 'trimestre') : t('trimestres', 'quarters', 'trimestres')}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span
                    className="text-neutral-400"
                    data-pt="Desconto total dado aos amigos:"
                    data-en="Total discount given to friends:"
                    data-es="Descuento total dado a los amigos:"
                  >
                    {t('Desconto total dado aos amigos:', 'Total discount given to friends:', 'Descuento total dado a los amigos:')}
                  </span>
                  <span className="font-bold text-emerald-400 font-mono text-sm">
                    R$ {totalDiscountGiven},00
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <a
                  href={CONTACT_INFO.instagramDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleShareDirect}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer text-decoration-none"
                >
                  <Share2 className="w-4 h-4" />
                  <span
                    data-pt="Compartilhar Convite no Direct"
                    data-en="Share Invite via Direct"
                    data-es="Compartir Invitación en Direct"
                  >
                    {t('Compartilhar Convite no Direct', 'Share Invite via Direct', 'Compartir Invitación en Direct')}
                  </span>
                </a>

                <button
                  onClick={handleCopyLink}
                  className="w-full py-2.5 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-700 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span
                        className="text-emerald-400"
                        data-pt="Mensagem Copiada!"
                        data-en="Message Copied!"
                        data-es="¡Mensaje Copiado!"
                      >
                        {t('Mensagem Copiada!', 'Message Copied!', '¡Mensaje Copiado!')}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-neutral-400" />
                      <span
                        data-pt="Copiar Texto de Indicação"
                        data-en="Copy Referral Text"
                        data-es="Copiar Texto de Invitación"
                      >
                        {t('Copiar Texto de Indicação', 'Copy Referral Text', 'Copiar Texto de Invitación')}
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
