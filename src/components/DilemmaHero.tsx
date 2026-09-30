import React, { useState } from 'react';
import {
  Compass,
  TrendingUp,
  ShieldCheck,
  Database,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Zap,
  Star,
} from 'lucide-react';
import { DILEMMAS } from '../data/cosmoData';
import { useCosmoLanguage } from '../utils/i18n';

interface DilemmaHeroProps {
  onSelectPackageForSimulation: (packageId: 'pulso' | 'sinergia' | 'premium') => void;
}

export const DilemmaHero: React.FC<DilemmaHeroProps> = ({
  onSelectPackageForSimulation,
}) => {
  const [selectedDilemmaId, setSelectedDilemmaId] = useState<string>(DILEMMAS[1].id);
  const { t } = useCosmoLanguage();

  const selectedDilemma =
    DILEMMAS.find((d) => d.id === selectedDilemmaId) || DILEMMAS[0];

  const handleSelectDilemma = (id: string) => {
    setSelectedDilemmaId(id);
    setTimeout(() => {
      const responseEl = document.getElementById('diagnostico-resultado');
      if (responseEl) {
        responseEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 60);
  };

  const getDilemmaIcon = (name: string) => {
    switch (name) {
      case 'Compass':
        return <Compass className="w-5 h-5" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5" />;
      case 'Database':
        return <Database className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      default:
        return <Zap className="w-5 h-5" />;
    }
  };

  const heroDescPt = "Sem mensalidades eternas de ferramentas que você mal usa. Na <strong class='text-amber-300 font-semibold'>Cosmo Nova Tech</strong>, entregamos estrutura modular fechada de 3 meses: <span class='text-neutral-200'>Google Empresa dominante</span>, <span class='text-neutral-200'>YouTube e redes programadas</span>, <span class='text-neutral-200'>mídia com Edição Avançada</span> e <span class='text-neutral-200'>domínio próprio incluso</span>.";
  const heroDescEn = "No eternal subscriptions for tools you barely use. At <strong class='text-amber-300 font-semibold'>Cosmo Nova Tech</strong>, we deliver a closed 3-month modular structure: <span class='text-neutral-200'>dominant Google Business</span>, <span class='text-neutral-200'>scheduled YouTube & socials</span>, <span class='text-neutral-200'>media with Advanced Editing</span>, and <span class='text-neutral-200'>own domain included</span>.";
  const heroDescEs = "Sin cuotas mensuales eternas por herramientas que apenas usa. En <strong class='text-amber-300 font-semibold'>Cosmo Nova Tech</strong>, entregamos una estructura modular cerrada de 3 meses: <span class='text-neutral-200'>Google Empresa dominante</span>, <span class='text-neutral-200'>YouTube y redes programadas</span>, <span class='text-neutral-200'>medios con Edición Avanzada</span> y <span class='text-neutral-200'>dominio propio incluido</span>.";

  return (
    <section id="dilemas" className="relative pt-12 pb-20 overflow-hidden">
      {/* Background Ambience & Lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none opacity-40">
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-amber-500/15 rounded-full blur-[120px]" />
        <div className="absolute top-20 right-1/4 w-80 h-80 bg-amber-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Top Tag & Hero Statement */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wide uppercase mb-4 shadow-[0_0_15px_rgba(245,158,11,0.15)]">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span
              data-pt="Presença Digital Inteligente & Tração Comercial para PMEs"
              data-en="Intelligent Digital Presence & Commercial Traction for SMBs"
              data-es="Presencia Digital Inteligente & Tracción Comercial para PYMEs"
            >
              {t(
                'Presença Digital Inteligente & Tração Comercial para PMEs',
                'Intelligent Digital Presence & Commercial Traction for SMBs',
                'Presencia Digital Inteligente & Tracción Comercial para PYMEs'
              )}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-100 tracking-tight leading-[1.15]">
            <span
              data-pt="Chega de papo furado. "
              data-en="No more empty promises. "
              data-es="Basta de promesas vacías. "
            >
              {t('Chega de papo furado. ', 'No more empty promises. ', 'Basta de promesas vacías. ')}
            </span>
            <span
              className="gold-gradient-text block mt-1 font-['Cinzel',serif]"
              data-pt="Sua empresa no topo com soberania."
              data-en="Your business at the top with sovereignty."
              data-es="Su empresa en la cima con soberanía."
            >
              {t(
                'Sua empresa no topo com soberania.',
                'Your business at the top with sovereignty.',
                'Su empresa en la cima con soberanía.'
              )}
            </span>
          </h1>

          {/* Full Long Hero Description Paragraph with HTML and full translation */}
          <p
            className="mt-5 text-base sm:text-lg text-neutral-300 leading-relaxed font-normal"
            data-pt={heroDescPt}
            data-en={heroDescEn}
            data-es={heroDescEs}
            dangerouslySetInnerHTML={{
              __html: t(heroDescPt, heroDescEn, heroDescEs),
            }}
          />

          {/* Quick value badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-neutral-300">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-900/80 border border-neutral-800">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              <span
                data-pt="Ciclo fechado de 3 meses"
                data-en="Closed 3-month cycle"
                data-es="Ciclo cerrado de 3 meses"
              >
                {t('Ciclo fechado de 3 meses', 'Closed 3-month cycle', 'Ciclo cerrado de 3 meses')}
              </span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-900/80 border border-neutral-800">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              <span
                data-pt="Domínio registrado incluso"
                data-en="Registered domain included"
                data-es="Dominio registrado incluido"
              >
                {t('Domínio registrado incluso', 'Registered domain included', 'Dominio registrado incluido')}
              </span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-900/80 border border-neutral-800">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              <span
                data-pt="Mídias com Edição Avançada"
                data-en="Media with Advanced Editing"
                data-es="Medios con Edición Avanzada"
              >
                {t('Mídias com Edição Avançada', 'Media with Advanced Editing', 'Medios con Edición Avanzada')}
              </span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-900/80 border border-neutral-800">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              <span
                data-pt="Zero dependência de terceiros"
                data-en="Zero third-party dependency"
                data-es="Cero dependencia de terceros"
              >
                {t('Zero dependência de terceiros', 'Zero third-party dependency', 'Cero dependencia de terceros')}
              </span>
            </div>
          </div>
        </div>

        {/* The 5 Practical Dilemmas */}
        <div className="mt-10 rounded-2xl bg-neutral-900/90 border border-amber-500/25 p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-neutral-800/80 gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
                <Zap className="w-4 h-4" />
                <span
                  data-pt="Sintonização Imediata de Contexto"
                  data-en="Instant Context Alignment"
                  data-es="Alineación Inmediata de Contexto"
                >
                  {t(
                    'Sintonização Imediata de Contexto',
                    'Instant Context Alignment',
                    'Alineación Inmediata de Contexto'
                  )}
                </span>
              </div>
              <h2
                className="text-xl sm:text-2xl font-bold text-neutral-100 mt-1"
                data-pt="Qual é a principal trava do seu negócio hoje?"
                data-en="What is your business's main bottleneck today?"
                data-es="¿Cuál es el principal obstáculo de su negocio hoy?"
              >
                {t(
                  'Qual é a principal trava do seu negócio hoje?',
                  "What is your business's main bottleneck today?",
                  '¿Cuál es el principal obstáculo de su negocio hoy?'
                )}
              </h2>
            </div>
            <p
              className="text-xs sm:text-sm text-neutral-400 max-w-sm"
              data-pt="Clique no seu maior desafio agora. A gente te dá o diagnóstico preto no branco e o remédio exato."
              data-en="Click on your biggest challenge now. We give you a clear-cut diagnosis and the exact solution."
              data-es="Haga clic en su mayor desafío ahora. Le damos el diagnóstico claro y la solución exacta."
            >
              {t(
                'Clique no seu maior desafio agora. A gente te dá o diagnóstico preto no branco e o remédio exato.',
                'Click on your biggest challenge now. We give you a clear-cut diagnosis and the exact solution.',
                'Haga clic en su mayor desafío ahora. Le damos el diagnóstico claro y la solución exacta.'
              )}
            </p>
          </div>

          {/* Dilemma Selector Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-6">
            {DILEMMAS.map((dilemma) => {
              const isActive = selectedDilemmaId === dilemma.id;
              return (
                <button
                  key={dilemma.id}
                  onClick={() => handleSelectDilemma(dilemma.id)}
                  className={`dilemma-option-card p-4 rounded-xl text-left transition-all duration-200 flex flex-col justify-between border cursor-pointer ${
                    isActive
                      ? 'dilemma-active bg-gradient-to-b from-amber-500/20 to-amber-950/40 border-amber-400/80 shadow-[0_0_20px_rgba(245,158,11,0.2)] scale-[1.02]'
                      : 'dilemma-inactive bg-neutral-950/60 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`p-2 rounded-lg ${
                        isActive
                          ? 'bg-amber-400 text-neutral-950 font-bold'
                          : 'bg-neutral-800 text-neutral-300'
                      }`}
                    >
                      {getDilemmaIcon(dilemma.iconName)}
                    </div>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                    )}
                  </div>
                  <div>
                    <h3
                      className={`text-sm font-semibold leading-snug dilemma-card-title ${
                        isActive ? 'text-amber-200' : 'text-neutral-200'
                      }`}
                      data-pt={dilemma.shortQuestion}
                      data-en={dilemma.shortQuestion_en}
                      data-es={dilemma.shortQuestion_es}
                    >
                      {t(dilemma.shortQuestion, dilemma.shortQuestion_en, dilemma.shortQuestion_es)}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Diagnostic & Practical Solution Card with Scroll ID */}
          <div
            id="diagnostico-resultado"
            className="mt-8 rounded-xl bg-neutral-950/80 border border-neutral-800 p-6 sm:p-8 relative overflow-hidden scroll-mt-24"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left Column: The Real Diagnosis */}
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span
                    data-pt="Diagnóstico Preto no Branco"
                    data-en="Clear-Cut Diagnosis"
                    data-es="Diagnóstico Claro y Preciso"
                  >
                    {t(
                      'Diagnóstico Preto no Branco',
                      'Clear-Cut Diagnosis',
                      'Diagnóstico Claro y Preciso'
                    )}
                  </span>
                </div>

                <p
                  className="text-base sm:text-lg text-neutral-200 font-medium leading-relaxed"
                  data-pt={`"${selectedDilemma.diagnosis}"`}
                  data-en={`"${selectedDilemma.diagnosis_en}"`}
                  data-es={`"${selectedDilemma.diagnosis_es}"`}
                >
                  "{t(selectedDilemma.diagnosis, selectedDilemma.diagnosis_en, selectedDilemma.diagnosis_es)}"
                </p>

                <div className="pt-2 border-t border-neutral-800/80">
                  <div className="text-xs uppercase font-mono text-neutral-400 mb-1 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    <span
                      data-pt="O que faremos na prática:"
                      data-en="What we will do in practice:"
                      data-es="Lo que haremos en la práctica:"
                    >
                      {t(
                        'O que faremos na prática:',
                        'What we will do in practice:',
                        'Lo que haremos en la práctica:'
                      )}
                    </span>
                  </div>
                  <p
                    className="text-sm text-neutral-300 leading-relaxed strategic-action"
                    data-pt={selectedDilemma.strategicAction}
                    data-en={selectedDilemma.strategicAction_en}
                    data-es={selectedDilemma.strategicAction_es}
                  >
                    {t(
                      selectedDilemma.strategicAction,
                      selectedDilemma.strategicAction_en,
                      selectedDilemma.strategicAction_es
                    )}
                  </p>
                </div>
              </div>

              {/* Right Column: Recommended Solution Box */}
              <div className="lg:col-span-5 bg-gradient-to-br from-neutral-900 to-neutral-950 p-6 rounded-xl border border-amber-500/40 shadow-lg flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-amber-400 font-mono uppercase tracking-wider mb-2">
                    <span
                      data-pt="Recomendação Cosmo Nova"
                      data-en="Cosmo Nova Recommendation"
                      data-es="Recomendación Cosmo Nova"
                    >
                      {t(
                        'Recomendação Cosmo Nova',
                        'Cosmo Nova Recommendation',
                        'Recomendación Cosmo Nova'
                      )}
                    </span>
                    <div className="flex items-center text-amber-400">
                      <Star className="w-3 h-3 fill-amber-400" />
                      <Star className="w-3 h-3 fill-amber-400" />
                      <Star className="w-3 h-3 fill-amber-400" />
                    </div>
                  </div>

                  <h4
                    className="text-2xl font-black text-neutral-100 flex items-center gap-2"
                    data-pt={selectedDilemma.recommendedPackageName}
                    data-en={selectedDilemma.recommendedPackageName_en}
                    data-es={selectedDilemma.recommendedPackageName_es}
                  >
                    {t(
                      selectedDilemma.recommendedPackageName,
                      selectedDilemma.recommendedPackageName_en,
                      selectedDilemma.recommendedPackageName_es
                    )}
                  </h4>

                  <p
                    className="text-xs text-neutral-300 mt-2 leading-relaxed"
                    data-pt={selectedDilemma.whyThisPackage}
                    data-en={selectedDilemma.whyThisPackage_en}
                    data-es={selectedDilemma.whyThisPackage_es}
                  >
                    {t(
                      selectedDilemma.whyThisPackage,
                      selectedDilemma.whyThisPackage_en,
                      selectedDilemma.whyThisPackage_es
                    )}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-800 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    onClick={() => {
                      onSelectPackageForSimulation(selectedDilemma.recommendedPackageId);
                      const el = document.getElementById('simulador');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 font-bold text-sm hover:from-amber-400 hover:to-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.35)] transition-all cursor-pointer"
                  >
                    <span
                      data-pt="Configurar Esse Pacote"
                      data-en="Configure This Package"
                      data-es="Configurar Este Paquete"
                    >
                      {t(
                        'Configurar Esse Pacote',
                        'Configure This Package',
                        'Configurar Este Paquete'
                      )}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#pacotes"
                    className="w-full sm:w-auto px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-700 hover:border-neutral-500 text-xs font-semibold text-neutral-300 text-center transition-colors"
                    data-pt="Ver Todos os Pacotes"
                    data-en="View All Packages"
                    data-es="Ver Todos los Paquetes"
                  >
                    {t('Ver Todos os Pacotes', 'View All Packages', 'Ver Todos los Paquetes')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
