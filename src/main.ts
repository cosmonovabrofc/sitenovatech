import './index.css';
import { ICONS, LINKS } from './icons';
import { TRANSLATIONS } from './i18n';
import type {
  DilemmaId,
  Lang,
  ModuleId,
  PackageId,
  PricingTabId,
  ShowcaseTabId,
  Theme,
} from './types';

interface AppState {
  lang: Lang;
  theme: Theme;
  activeDilemma: DilemmaId;
  activeShowcaseTab: ShowcaseTabId;
  pricingTab: PricingTabId;
  selectedPackage: PackageId;
  selectedModule: ModuleId;
  hasReferralDiscount: boolean;
  referralCount: number;
  mobileMenuOpen: boolean;
  openFaqIndex: number | null;
}

const STORAGE_KEYS = {
  lang: 'cosmonova_lang',
  theme: 'cosmonova_theme',
};

function getInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    if (saved === 'pt' || saved === 'en' || saved === 'es') return saved;
  } catch {
    // ignore storage errors
  }
  return 'pt';
}

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  // Dark mode by default as requested
  return 'dark';
}

const state: AppState = {
  lang: getInitialLang(),
  theme: getInitialTheme(),
  activeDilemma: 'alinhamento',
  activeShowcaseTab: 'quantum',
  pricingTab: 'base',
  selectedPackage: 'pulso',
  selectedModule: 'none',
  hasReferralDiscount: false,
  referralCount: 2,
  mobileMenuOpen: false,
  openFaqIndex: null,
};

function formatBRL(val: number): string {
  return `R$ ${val.toFixed(2).replace('.', ',')}`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function applyThemeToDocument(theme: Theme): void {
  const htmlEl = document.documentElement;
  if (theme === 'dark') {
    htmlEl.classList.add('dark');
  } else {
    htmlEl.classList.remove('dark');
  }
  try {
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  } catch {
    // ignore
  }
}

function applyLangToDocument(lang: Lang): void {
  const copy = TRANSLATIONS[lang];
  document.documentElement.lang = copy.htmlLang;
  document.title = copy.pageTitle;
  try {
    localStorage.setItem(STORAGE_KEYS.lang, lang);
  } catch {
    // ignore
  }
}

let toastTimer: number | null = null;
function showToast(message: string): void {
  let toastEl = document.getElementById('cosmo-toast');
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.id = 'cosmo-toast';
    toastEl.className =
      'fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-semibold text-sm shadow-lg shadow-amber-500/25 flex items-center gap-2 transition-all duration-200 opacity-0 translate-y-2 pointer-events-none';
    document.body.appendChild(toastEl);
  }
  toastEl.innerHTML = `${ICONS.check}<span>${escapeHtml(message)}</span>`;
  requestAnimationFrame(() => {
    toastEl?.classList.remove('opacity-0', 'translate-y-2');
    toastEl?.classList.add('opacity-100', 'translate-y-0');
  });
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toastEl?.classList.add('opacity-0', 'translate-y-2');
    toastEl?.classList.remove('opacity-100', 'translate-y-0');
  }, 2400);
}

async function copyToClipboard(text: string, toastMsg: string): Promise<void> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    showToast(toastMsg);
  } catch {
    showToast(toastMsg);
  }
}

function scrollToSection(hash: string): void {
  const id = hash.replace('#', '');
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function getDilemmaIcon(icon: 'compass' | 'trending' | 'shield' | 'lock' | 'megaphone'): string {
  return ICONS[icon];
}

function getPillarIcon(icon: 'mapPin' | 'youtube' | 'atom' | 'shieldCheck'): string {
  return ICONS[icon];
}

function renderHeader(): string {
  const t = TRANSLATIONS[state.lang];
  const isDark = state.theme === 'dark';

  const langBtn = (code: Lang, label: string) => {
    const active = state.lang === code;
    return `
      <button
        type="button"
        data-action="set-lang"
        data-lang="${code}"
        aria-pressed="${active}"
        class="px-2.5 py-1 text-[11px] font-bold rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
          active
            ? 'bg-amber-500 text-slate-950 shadow-sm'
            : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
        }"
      >
        ${label}
      </button>
    `;
  };

  return `
    <header class="sticky top-0 z-40 border-b border-slate-200/90 dark:border-white/10 bg-white/90 dark:bg-[#070709]/90 backdrop-blur-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <!-- Brand -->
        <a href="#top" class="flex items-center gap-2.5 shrink-0 group focus-visible:outline-2 focus-visible:outline-amber-500 rounded-lg">
          ${ICONS.brandLogo}
          <div class="flex flex-col leading-none">
            <span class="font-display font-extrabold tracking-wider text-sm text-slate-900 dark:text-white whitespace-nowrap">COSMO NOVA</span>
            <span class="font-display font-bold tracking-[0.26em] text-[10px] text-amber-600 dark:text-amber-400 mt-0.5 whitespace-nowrap">TECH</span>
          </div>
        </a>

        <!-- Desktop Nav -->
        <nav class="hidden lg:flex items-center gap-6 text-[13px] font-medium text-slate-600 dark:text-zinc-300" aria-label="Primary">
          <a href="#destravar" data-scroll="#destravar" class="hover:text-amber-600 dark:hover:text-amber-400 transition-colors whitespace-nowrap shrink-0">${escapeHtml(t.nav.unlock)}</a>
          <a href="#pacotes" data-scroll="#pacotes" class="hover:text-amber-600 dark:hover:text-amber-400 transition-colors whitespace-nowrap shrink-0">${escapeHtml(t.nav.packages)}</a>
          <a href="#simulador" data-scroll="#simulador" class="hover:text-amber-600 dark:hover:text-amber-400 transition-colors whitespace-nowrap shrink-0">${escapeHtml(t.nav.simulator)}</a>
          <a href="#contato" data-scroll="#contato" class="hover:text-amber-600 dark:hover:text-amber-400 transition-colors whitespace-nowrap shrink-0">${escapeHtml(t.nav.contact)}</a>
        </nav>

        <!-- Right Controls -->
        <div class="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <!-- Language Switcher -->
          <div class="hidden sm:flex items-center bg-slate-100 dark:bg-[#121319] border border-slate-200 dark:border-white/10 rounded-full p-0.5" role="group" aria-label="Language">
            ${langBtn('pt', 'PT')}
            ${langBtn('en', 'EN')}
            ${langBtn('es', 'ES')}
          </div>

          <!-- Theme Toggle -->
          <button
            type="button"
            data-action="toggle-theme"
            aria-label="${escapeHtml(t.nav.toggleThemeLabel)}"
            title="${escapeHtml(t.nav.toggleThemeLabel)}"
            class="w-9 h-9 rounded-full flex items-center justify-center bg-slate-100 dark:bg-[#121319] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-amber-400 hover:border-amber-500/60 transition-colors cursor-pointer shrink-0"
          >
            ${isDark ? ICONS.sun : ICONS.moon}
          </button>

          <!-- Google Profile Link -->
          <a
            href="${LINKS.googleBusiness}"
            target="_blank"
            rel="noopener noreferrer"
            class="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#121319] text-xs font-medium text-slate-700 dark:text-zinc-200 hover:border-amber-500/50 transition-colors whitespace-nowrap shrink-0"
          >
            <span class="text-amber-500">${ICONS.mapPin.replace('w-5 h-5', 'w-3.5 h-3.5')}</span>
            <span>${escapeHtml(t.nav.googleProfile)}</span>
          </a>

          <!-- Primary CTA -->
          <a
            href="#simulador"
            data-scroll="#simulador"
            class="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-xs tracking-wide transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-amber-500/20"
          >
            ${escapeHtml(t.nav.simulateBtn)}
          </a>

          <!-- Mobile Menu Button -->
          <button
            type="button"
            data-action="toggle-mobile-menu"
            aria-expanded="${state.mobileMenuOpen}"
            aria-label="Menu"
            class="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#121319] text-slate-800 dark:text-white cursor-pointer"
          >
            ${state.mobileMenuOpen ? ICONS.close : ICONS.menu}
          </button>
        </div>
      </div>

      <!-- Mobile Drawer -->
      ${
        state.mobileMenuOpen
          ? `
        <div class="lg:hidden border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0C10] px-4 py-4 space-y-3 animate-panel">
          <nav class="flex flex-col gap-2 text-sm font-medium text-slate-700 dark:text-zinc-200">
            <a href="#destravar" data-scroll="#destravar" class="py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5">${escapeHtml(t.nav.unlock)}</a>
            <a href="#pacotes" data-scroll="#pacotes" class="py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5">${escapeHtml(t.nav.packages)}</a>
            <a href="#simulador" data-scroll="#simulador" class="py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5">${escapeHtml(t.nav.simulator)}</a>
            <a href="#contato" data-scroll="#contato" class="py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5">${escapeHtml(t.nav.contact)}</a>
          </nav>
          <div class="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-white/10">
            <div class="flex items-center bg-slate-100 dark:bg-[#121319] border border-slate-200 dark:border-white/10 rounded-full p-0.5">
              ${langBtn('pt', 'PT')}
              ${langBtn('en', 'EN')}
              ${langBtn('es', 'ES')}
            </div>
            <a
              href="${LINKS.googleBusiness}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-700 dark:text-zinc-200"
            >
              <span class="text-amber-500">${ICONS.mapPin.replace('w-5 h-5', 'w-3.5 h-3.5')}</span>
              <span>${escapeHtml(t.nav.googleProfile)}</span>
            </a>
          </div>
          <a
            href="#simulador"
            data-scroll="#simulador"
            class="block w-full text-center px-4 py-2.5 rounded-lg bg-amber-500 text-slate-950 font-display font-bold text-xs tracking-wide"
          >
            ${escapeHtml(t.nav.simulateBtn)}
          </a>
        </div>
      `
          : ''
      }
    </header>
  `;
}

function renderHero(): string {
  const t = TRANSLATIONS[state.lang].hero;
  const pillIcons = [ICONS.checkCircle, ICONS.globe, ICONS.film, ICONS.key];

  return `
    <section id="top" class="relative overflow-hidden border-b border-slate-200/80 dark:border-white/5 ${
      state.theme === 'dark' ? 'hero-glow-dark' : 'hero-glow-light'
    }">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 sm:pt-16 sm:pb-16 text-center">
        <!-- Top Kicker -->
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-400 text-[11px] font-bold tracking-[0.14em] uppercase mb-6">
          ${ICONS.sparkle}
          <span>${escapeHtml(t.kicker)}</span>
        </div>

        <!-- Headline -->
        <h1 class="font-display font-black tracking-tight text-slate-900 dark:text-white text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] max-w-4xl mx-auto [text-wrap:balance]">
          <span class="block font-bold text-2xl sm:text-4xl lg:text-[2.85rem] mb-1.5 text-slate-800 dark:text-zinc-100">${escapeHtml(t.headlineStart)}</span>
          <span class="uppercase">${escapeHtml(t.headlineMain)} </span>
          <span class="uppercase text-amber-500 dark:text-amber-400">${escapeHtml(t.headlineHighlight)}</span>
        </h1>

        <!-- Subtitle -->
        <p class="mt-6 text-sm sm:text-base lg:text-[17px] leading-relaxed text-slate-600 dark:text-zinc-300 max-w-3xl mx-auto">
          ${escapeHtml(t.subtitle)}
        </p>

        <!-- 4 Feature Pills -->
        <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto">
          ${t.pills
            .map(
              (text, idx) => `
            <div class="flex items-center justify-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/90 dark:bg-[#111218]/90 border border-slate-200 dark:border-amber-500/40 text-xs sm:text-[13px] font-medium text-slate-700 dark:text-zinc-200 shadow-xs">
              <span class="text-amber-500">${pillIcons[idx]}</span>
              <span class="truncate">${escapeHtml(text)}</span>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderDilemmasSection(): string {
  const ds = TRANSLATIONS[state.lang].dilemmasSection;
  const activeItem = ds.items.find((d) => d.id === state.activeDilemma) || ds.items[0];

  const dotsHtml = [1, 2, 3]
    .map(
      (n) =>
        `<span class="w-2 h-2 rounded-full ${
          n <= activeItem.tierDots ? 'bg-amber-500' : 'bg-slate-300 dark:bg-zinc-700'
        }"></span>`
    )
    .join('');

  return `
    <section id="destravar" class="py-14 sm:py-16 border-b border-slate-200/80 dark:border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Section Header -->
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <div class="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400 mb-2">
              ${ICONS.sparkle}
              <span>${escapeHtml(ds.kicker)}</span>
            </div>
            <h2 class="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white [text-wrap:balance]">
              ${escapeHtml(ds.title)}
            </h2>
          </div>
          <p class="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 max-w-sm lg:text-right">
            ${escapeHtml(ds.helper)}
          </p>
        </div>

        <!-- 5 Dilemma Selector Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mb-6" role="tablist" aria-label="${escapeHtml(ds.title)}">
          ${ds.items
            .map((item) => {
              const isSelected = item.id === state.activeDilemma;
              return `
              <button
                type="button"
                role="tab"
                aria-selected="${isSelected}"
                data-action="select-dilemma"
                data-dilemma="${item.id}"
                class="relative text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer flex flex-col justify-between min-h-[126px] ${
                  isSelected
                    ? 'border-amber-500 bg-amber-50/70 dark:bg-[#19150B] shadow-md shadow-amber-500/10'
                    : 'border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0E0F14] hover:border-amber-500/60 dark:hover:border-amber-400/70'
                }"
              >
                <div class="flex items-start justify-between gap-2 mb-3">
                  <div class="w-9 h-9 rounded-lg flex items-center justify-center ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-100 dark:bg-[#171922] text-slate-600 dark:text-zinc-400'
                  }">
                    ${getDilemmaIcon(item.icon)}
                  </div>
                  ${
                    isSelected
                      ? `<span class="w-5 h-5 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center">${ICONS.check.replace('w-4 h-4', 'w-3 h-3')}</span>`
                      : ''
                  }
                </div>
                <span class="text-[13px] font-semibold leading-snug ${
                  isSelected ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-zinc-300'
                }">
                  ${escapeHtml(item.label)}
                </span>
              </button>
            `;
            })
            .join('')}
        </div>

        <!-- Diagnosis & Recommendation Panel -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch animate-panel" id="dilemma-diagnosis-panel">
          <!-- Left Diagnosis -->
          <div class="scroll-mt-20 lg:col-span-8 p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13] flex flex-col justify-between">
            <div>
              <div class="inline-flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400 mb-3">
                ${ICONS.quote}
                <span>${escapeHtml(ds.diagnosisTitle)}</span>
              </div>
              <p class="text-base sm:text-lg font-medium leading-relaxed text-slate-800 dark:text-zinc-100">
                ${escapeHtml(activeItem.diagnosis)}
              </p>
            </div>

            <div class="mt-6 pt-5 border-t border-slate-200 dark:border-white/10">
              <div class="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] uppercase text-amber-600 dark:text-amber-400 mb-1.5">
                ${ICONS.sparkle}
                <span>${escapeHtml(ds.actionKicker)}</span>
              </div>
              <p class="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                ${escapeHtml(activeItem.action)}
              </p>
            </div>
          </div>

          <!-- Right Recommendation -->
          <div class="lg:col-span-4 p-6 sm:p-7 rounded-2xl border border-amber-500/40 bg-amber-50/50 dark:bg-[#14110B] flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="text-[11px] font-bold tracking-[0.12em] uppercase text-amber-700 dark:text-amber-400">
                  ${escapeHtml(ds.recKicker)}
                </span>
                <div class="flex items-center gap-1" aria-hidden="true">${dotsHtml}</div>
              </div>
              <h3 class="font-display font-bold text-2xl text-slate-900 dark:text-white mb-2">
                ${escapeHtml(activeItem.recommendedPkgName)}
              </h3>
              <p class="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                ${escapeHtml(activeItem.recommendedDesc)}
              </p>
            </div>

            <div class="mt-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-2.5">
              <button
                type="button"
                data-action="configure-recommended"
                data-package="${activeItem.recommendedPkgId}"
                class="flex-1 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-xs tracking-wide transition-colors cursor-pointer whitespace-nowrap"
              >
                ${escapeHtml(ds.configureBtn)}
              </button>
              <a
                href="#pacotes"
                data-scroll="#pacotes"
                class="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0E0F14] hover:border-amber-500/50 text-slate-800 dark:text-zinc-200 font-semibold text-xs text-center transition-colors whitespace-nowrap"
              >
                ${escapeHtml(ds.viewAllBtn)}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderPresenceSection(): string {
  const ps = TRANSLATIONS[state.lang].presenceSection;
  const activeTab = ps.tabs.find((t) => t.id === state.activeShowcaseTab) || ps.tabs[0];

  const kickerColorMap: Record<'amber' | 'emerald' | 'red' | 'rose', string> = {
    amber: 'text-amber-600 dark:text-amber-400',
    emerald: 'text-emerald-600 dark:text-emerald-400',
    red: 'text-red-600 dark:text-red-400',
    rose: 'text-pink-600 dark:text-pink-400',
  };

  return `
    <section id="presenca" class="py-14 sm:py-16 border-b border-slate-200/80 dark:border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-10">
          <div class="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400 mb-2">
            ${ICONS.sparkle}
            <span>${escapeHtml(ps.kicker)}</span>
          </div>
          <h2 class="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
            ${escapeHtml(ps.titleStart)}
            <span class="block uppercase text-amber-500 dark:text-amber-400">${escapeHtml(ps.titleHighlight)}</span>
          </h2>
          <p class="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
            ${escapeHtml(ps.subtitle)}
          </p>
        </div>

        <!-- 4 Pillars Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          ${ps.pillars
            .map(
              (pillar) => `
            <div class="p-5 rounded-2xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13] flex flex-col">
              <div class="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/25 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
                ${getPillarIcon(pillar.icon)}
              </div>
              <h3 class="font-display font-bold text-base text-slate-900 dark:text-white mb-2">
                ${escapeHtml(pillar.title)}
              </h3>
              <p class="text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-zinc-400">
                ${escapeHtml(pillar.description)}
              </p>
            </div>
          `
            )
            .join('')}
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
                ${escapeHtml(ps.browserUrl)}
              </span>
            </div>

            <!-- 4 Interactive Tabs -->
            <div class="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Integrated Presence Tabs">
              ${ps.tabs
                .map((tab) => {
                  const isActive = tab.id === state.activeShowcaseTab;
                  return `
                  <button
                    type="button"
                    role="tab"
                    aria-selected="${isActive}"
                    data-action="select-showcase-tab"
                    data-tab="${tab.id}"
                    class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 shadow-xs'
                        : 'text-slate-600 dark:text-zinc-300 hover:bg-slate-200/70 dark:hover:bg-white/5'
                    }"
                  >
                    ${escapeHtml(tab.tabLabel)}
                  </button>
                `;
                })
                .join('')}
            </div>
          </div>

          <!-- Active Tab Content -->
          <div class="p-6 sm:p-8 animate-panel">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-white/10">
              <div class="max-w-2xl">
                <div class="inline-flex items-center gap-1.5 text-xs font-bold ${kickerColorMap[activeTab.kickerColor]} mb-2">
                  ${ICONS.sparkle}
                  <span>${escapeHtml(activeTab.kicker)}</span>
                </div>
                <h3 class="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white tracking-tight">
                  ${escapeHtml(activeTab.title)}
                </h3>
                <div class="mt-2 flex items-center gap-2 text-xs text-slate-600 dark:text-zinc-300">
                  ${
                    activeTab.showStars
                      ? `<span class="inline-flex items-center gap-0.5">${ICONS.star}${ICONS.star}${ICONS.star}${ICONS.star}${ICONS.star}</span>`
                      : ''
                  }
                  <span>${escapeHtml(activeTab.metaText)}</span>
                </div>
                <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                  ${escapeHtml(activeTab.description)}
                </p>
              </div>

              <div class="flex flex-col items-start lg:items-end gap-2 shrink-0">
                ${
                  activeTab.ctaExternal
                    ? `<a
                        href="${activeTab.ctaHref}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-xs tracking-wide transition-colors whitespace-nowrap"
                      >${escapeHtml(activeTab.ctaLabel)}</a>`
                    : `<a
                        href="${activeTab.ctaHref}"
                        data-scroll="${activeTab.ctaScrollTo || '#simulador'}"
                        class="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-xs tracking-wide transition-colors whitespace-nowrap"
                      >${escapeHtml(activeTab.ctaLabel)}</a>`
                }
                <span class="font-mono-num text-[11px] text-slate-400 dark:text-zinc-500">
                  ${escapeHtml(activeTab.subUrl)}
                </span>
              </div>
            </div>

            <!-- 3 Bottom Feature Mini-Cards -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              ${activeTab.cards
                .map(
                  (c) => `
                <div class="p-4 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-slate-50/70 dark:bg-[#12131A]">
                  <h4 class="font-display font-bold text-sm text-slate-900 dark:text-white mb-1.5">
                    ${escapeHtml(c.title)}
                  </h4>
                  <p class="text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                    ${escapeHtml(c.text)}
                  </p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderPackagesSection(): string {
  const copy = TRANSLATIONS[state.lang];
  const pk = copy.packagesSection;
  const sim = copy.simulatorSection;

  const isBase = state.pricingTab === 'base';

  return `
    <section id="pacotes" class="py-14 sm:py-16 border-b border-slate-200/80 dark:border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-8">
          <div class="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400 mb-2">
            ${ICONS.sparkle}
            <span>${escapeHtml(pk.kicker)}</span>
          </div>
          <h2 class="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
            ${escapeHtml(pk.titleStart)}
            <span class="text-amber-500 dark:text-amber-400"> ${escapeHtml(pk.titleHighlight)}</span>
          </h2>
          <p class="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
            ${escapeHtml(pk.subtitle)}
          </p>

          <!-- Segmented Switch -->
          <div class="mt-6 inline-flex items-center p-1 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#12131A]" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected="${isBase}"
              data-action="set-pricing-tab"
              data-tab="base"
              class="px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                isBase
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : 'text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white'
              }"
            >
              ${escapeHtml(pk.tabBase)}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected="${!isBase}"
              data-action="set-pricing-tab"
              data-tab="vibepacks"
              class="px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                !isBase
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : 'text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white'
              }"
            >
              ${escapeHtml(pk.tabVibePacks)}
            </button>
          </div>
        </div>

        ${
          isBase
            ? `
          <!-- 3 Base Packages Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch animate-panel">
            ${pk.packages
              .map(
                (pkg) => `
              <article class="relative rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-colors ${
                pkg.featured
                  ? 'border-2 border-amber-500 bg-white dark:bg-[#11100B] shadow-lg shadow-amber-500/10'
                  : 'border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13]'
              }">
                <div>
                  ${
                    pkg.featured
                      ? `<div class="inline-block px-3 py-1 rounded-md bg-amber-500 text-slate-950 font-display font-extrabold text-[10px] tracking-[0.12em] uppercase mb-3">${escapeHtml(pkg.tierLabel)}</div>`
                      : `<div class="text-[11px] font-bold tracking-[0.14em] uppercase text-slate-500 dark:text-zinc-400 mb-3">${escapeHtml(pkg.tierLabel)}</div>`
                  }
                  <h3 class="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white tracking-tight">
                    ${escapeHtml(pkg.name)}
                  </h3>
                  <p class="mt-1.5 text-xs sm:text-[13px] text-slate-600 dark:text-zinc-400 min-h-[38px]">
                    ${escapeHtml(pkg.subtitle)}
                  </p>

                  <div class="mt-5 pb-5 border-b border-slate-200 dark:border-white/10">
                    <div class="flex items-baseline gap-2">
                      <span class="font-display font-black font-mono-num text-3xl sm:text-4xl text-slate-900 dark:text-white">
                        ${escapeHtml(pkg.priceFormatted)}
                      </span>
                      <span class="text-xs text-slate-500 dark:text-zinc-400">
                        ${escapeHtml(pkg.cycleText)}
                      </span>
                    </div>
                    <p class="mt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      ${escapeHtml(pkg.noTrapText)}
                    </p>
                  </div>

                  <div class="mt-5">
                    <div class="text-[11px] font-bold tracking-[0.12em] uppercase text-slate-500 dark:text-zinc-400 mb-3">
                      ${escapeHtml(pk.includedHeading)}
                    </div>
                    <ul class="space-y-2.5">
                      ${pkg.features
                        .map(
                          (feat) => `
                        <li class="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 dark:text-zinc-300 leading-snug">
                          <span class="text-amber-500 mt-0.5">${ICONS.check}</span>
                          <span>${escapeHtml(feat)}</span>
                        </li>
                      `
                        )
                        .join('')}
                    </ul>
                  </div>
                </div>

                <div class="mt-7 pt-2">
                  <button
                    type="button"
                    data-action="pick-package-and-scroll"
                    data-package="${pkg.id}"
                    class="w-full py-3 px-4 rounded-xl font-display font-bold text-xs tracking-wider uppercase transition-colors cursor-pointer ${
                      pkg.featured
                        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20'
                        : 'bg-slate-900 hover:bg-slate-800 text-white dark:bg-[#181922] dark:hover:bg-amber-500 dark:hover:text-slate-950 dark:border dark:border-white/10'
                    }"
                  >
                    ${escapeHtml(pkg.ctaLabel)}
                  </button>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        `
            : `
          <!-- Packs Vibe View -->
          <div class="animate-panel">
            <div class="text-center max-w-2xl mx-auto mb-6">
              <h3 class="font-display font-bold text-xl text-slate-900 dark:text-white">${escapeHtml(pk.vibePacksTitle)}</h3>
              <p class="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400">${escapeHtml(pk.vibePacksSubtitle)}</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              ${sim.addons
                .filter((a) => a.id !== 'none')
                .map(
                  (addon) => `
                <article class="rounded-2xl p-6 border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13] flex flex-col justify-between">
                  <div>
                    <div class="text-[11px] font-bold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400 mb-2">
                      ${escapeHtml(addon.vibeBadge)}
                    </div>
                    <h4 class="font-display font-extrabold text-xl text-slate-900 dark:text-white">${escapeHtml(addon.name)}</h4>
                    <p class="mt-1 text-xs text-slate-600 dark:text-zinc-400">${escapeHtml(addon.description)}</p>
                    <div class="mt-4 pb-4 border-b border-slate-200 dark:border-white/10">
                      <span class="font-display font-black font-mono-num text-3xl text-amber-500">${escapeHtml(addon.priceLabel)}</span>
                    </div>
                    <ul class="mt-4 space-y-2.5">
                      ${addon.extraItems
                        .map(
                          (item) => `
                        <li class="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 dark:text-zinc-300">
                          <span class="text-amber-500 mt-0.5">${ICONS.check}</span>
                          <span>${escapeHtml(item)}</span>
                        </li>
                      `
                        )
                        .join('')}
                    </ul>
                  </div>
                  <button
                    type="button"
                    data-action="pick-addon-and-scroll"
                    data-addon="${addon.id}"
                    class="mt-6 w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-xs tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    ${escapeHtml(pk.vibePackSelectBtn)}
                  </button>
                </article>
              `
                )
                .join('')}
            </div>
          </div>
        `
        }

        <!-- 3 Rules Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          ${pk.rules
            .map(
              (rule) => `
            <div class="p-5 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13]">
              <div class="text-[10px] font-bold tracking-[0.15em] uppercase text-amber-600 dark:text-amber-400 mb-1.5">
                ${escapeHtml(rule.label)}
              </div>
              <h3 class="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white mb-1.5">
                ${escapeHtml(rule.title)}
              </h3>
              <p class="text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                ${escapeHtml(rule.desc)}
              </p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

function renderSimulatorSection(): string {
  const copy = TRANSLATIONS[state.lang];
  const sim = copy.simulatorSection;
  const packages = copy.packagesSection.packages;

  const activePkg = packages.find((p) => p.id === state.selectedPackage) || packages[0];
  const activeAddon = sim.addons.find((a) => a.id === state.selectedModule) || sim.addons[0];
  const discount = state.hasReferralDiscount ? 25 : 0;
  const total = activePkg.price + activeAddon.price - discount;
  const deliverables = sim.getDeliverables(activePkg.id, activeAddon.id);

  const proposalText = sim.buildProposalMessage({
    pkgName: activePkg.name,
    pkgPrice: activePkg.price,
    addonName: activeAddon.name,
    addonPrice: activeAddon.price,
    hasReferral: state.hasReferralDiscount,
    total,
    deliverables,
  });

  const whatsappUrl = `${LINKS.whatsapp}?text=${encodeURIComponent(proposalText)}`;
  const emailUrl = `mailto:${LINKS.email}?subject=${encodeURIComponent(sim.emailSubject(activePkg.name))}&body=${encodeURIComponent(proposalText)}`;

  return `
    <section id="simulador" class="py-14 sm:py-16 border-b border-slate-200/80 dark:border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-10">
          <div class="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400 mb-2">
            ${ICONS.sparkle}
            <span>${escapeHtml(sim.kicker)}</span>
          </div>
          <h2 class="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
            ${escapeHtml(sim.titleStart)}
            <span class="text-amber-500 dark:text-amber-400"> ${escapeHtml(sim.titleHighlight)}</span>
          </h2>
          <p class="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
            ${escapeHtml(sim.subtitle)}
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
                    ${escapeHtml(sim.step1Label)}
                  </span>
                  <span class="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                    ${escapeHtml(sim.step1Cycle)}
                  </span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  ${packages
                    .map((pkg) => {
                      const isSel = pkg.id === state.selectedPackage;
                      return `
                      <button
                        type="button"
                        data-action="sim-select-package"
                        data-package="${pkg.id}"
                        aria-pressed="${isSel}"
                        class="text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between min-h-[126px] ${
                          isSel
                            ? 'border-amber-500 bg-amber-50/70 dark:bg-[#1A150B] shadow-sm shadow-amber-500/10'
                            : 'border-slate-200 dark:border-amber-500/40 bg-slate-50/60 dark:bg-[#12131A] hover:border-amber-500/60 dark:hover:border-amber-400/70'
                        }"
                      >
                        <div>
                          <div class="flex items-center justify-between gap-2 mb-1.5">
                            <span class="font-display font-bold text-sm text-slate-900 dark:text-white leading-tight">
                              ${escapeHtml(pkg.id === 'pulso' ? (state.lang === 'en' ? 'Starter Pulse' : 'Pulso de Partida') : pkg.id === 'sinergia' ? (state.lang === 'en' ? 'Synergy 21' : 'Sinergia 21') : state.lang === 'en' ? 'Cosmo Nexus Premium' : 'Cosmo Nexo Premium')}
                            </span>
                            <span class="w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                              isSel
                                ? 'bg-amber-500 text-slate-950'
                                : 'border border-slate-300 dark:border-zinc-600'
                            }">
                              ${isSel ? ICONS.check.replace('w-4 h-4', 'w-2.5 h-2.5') : ''}
                            </span>
                          </div>
                          <p class="text-[11px] leading-snug text-slate-500 dark:text-zinc-400 line-clamp-2">
                            ${escapeHtml(pkg.shortDesc)}
                          </p>
                        </div>
                        <div class="mt-3 font-display font-extrabold font-mono-num text-base text-amber-600 dark:text-amber-400">
                          ${escapeHtml(pkg.priceFormatted)}
                        </div>
                      </button>
                    `;
                    })
                    .join('')}
                </div>
              </div>

              <!-- Step 2: Expansion Addon -->
              <div id="sim-addon-step" class="scroll-mt-20">
                <div class="mb-3">
                  <span class="text-[11px] font-bold tracking-[0.12em] uppercase text-slate-700 dark:text-zinc-300">
                    ${escapeHtml(sim.step2Label)}
                  </span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                  ${sim.addons
                    .map((addon) => {
                      const isSel = addon.id === state.selectedModule;
                      return `
                      <button
                        type="button"
                        data-action="sim-select-addon"
                        data-addon="${addon.id}"
                        aria-pressed="${isSel}"
                        class="text-left p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between min-h-[112px] ${
                          isSel
                            ? 'border-amber-500 bg-amber-50/70 dark:bg-[#1A150B] shadow-sm shadow-amber-500/10'
                            : 'border-slate-200 dark:border-amber-500/40 bg-slate-50/60 dark:bg-[#12131A] hover:border-amber-500/60 dark:hover:border-amber-400/70'
                        }"
                      >
                        <div>
                          <div class="font-display font-bold text-xs sm:text-[13px] text-slate-900 dark:text-white mb-1">
                            ${escapeHtml(addon.name)}
                          </div>
                          <p class="text-[11px] leading-snug text-slate-500 dark:text-zinc-400">
                            ${escapeHtml(addon.description)}
                          </p>
                        </div>
                        <div class="mt-3 font-display font-extrabold font-mono-num text-xs sm:text-sm ${
                          addon.price === 0 && !isSel
                            ? 'text-slate-600 dark:text-zinc-300'
                            : 'text-amber-600 dark:text-amber-400'
                        }">
                          ${escapeHtml(addon.priceLabel)}
                        </div>
                      </button>
                    `;
                    })
                    .join('')}
                </div>
              </div>

              <!-- Step 3: Referral Discount Toggle -->
              <button
                type="button"
                data-action="toggle-referral-discount"
                aria-pressed="${state.hasReferralDiscount}"
                class="w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                  state.hasReferralDiscount
                    ? 'border-emerald-500/60 bg-emerald-50/70 dark:bg-[#0D1A15]'
                    : 'border-slate-200 dark:border-amber-500/40 bg-slate-50/60 dark:bg-[#12131A] hover:border-emerald-500/40 dark:hover:border-emerald-500/50'
                }"
              >
                <div class="flex items-start sm:items-center gap-3">
                  <span class="w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 sm:mt-0 transition-colors ${
                    state.hasReferralDiscount
                      ? 'bg-amber-500 text-slate-950'
                      : 'border border-slate-300 dark:border-zinc-600 bg-white dark:bg-[#0D0E13]'
                  }">
                    ${state.hasReferralDiscount ? ICONS.check.replace('w-4 h-4', 'w-3.5 h-3.5') : ''}
                  </span>
                  <div>
                    <div class="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      ${escapeHtml(sim.referralLabel)}
                    </div>
                    <div class="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                      ${escapeHtml(sim.referralSub)}
                    </div>
                  </div>
                </div>
                <span class="font-display font-extrabold font-mono-num text-xs sm:text-sm text-emerald-600 dark:text-emerald-400 whitespace-nowrap shrink-0">
                  ${escapeHtml(sim.referralBadge)}
                </span>
              </button>
            </div>

            <!-- Right Proposal Summary -->
            <div id="sim-proposal-summary" class="scroll-mt-20 lg:col-span-5 rounded-2xl border border-amber-500/40 bg-amber-50/40 dark:bg-[#11100C] p-5 sm:p-6">
              <div class="flex items-center justify-between gap-2 mb-1">
                <span class="text-[10px] font-bold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400">
                  ${escapeHtml(sim.summaryKicker)}
                </span>
                <span class="px-2.5 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-400 font-mono-num text-[11px] font-bold">
                  ${escapeHtml(sim.summaryCycleBadge)}
                </span>
              </div>

              <h3 class="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white mb-4">
                ${escapeHtml(
                  activePkg.id === 'pulso'
                    ? state.lang === 'en'
                      ? 'Starter Pulse'
                      : 'Pulso de Partida'
                    : activePkg.id === 'sinergia'
                      ? state.lang === 'en'
                        ? 'Synergy 21'
                        : 'Sinergia 21'
                      : state.lang === 'en'
                        ? 'Cosmo Nexus Premium'
                        : 'Cosmo Nexo Premium'
                )}
              </h3>

              <!-- Breakdown Lines -->
              <div class="space-y-2 pb-4 border-b border-slate-200 dark:border-white/10 text-xs sm:text-[13px]">
                <div class="flex items-center justify-between gap-2 text-slate-600 dark:text-zinc-300">
                  <span>${escapeHtml(sim.baseLineLabel)} (${escapeHtml(activePkg.id === 'pulso' ? (state.lang === 'en' ? 'Starter Pulse' : 'Pulso de Partida') : activePkg.id === 'sinergia' ? (state.lang === 'en' ? 'Synergy 21' : 'Sinergia 21') : state.lang === 'en' ? 'Cosmo Nexus Premium' : 'Cosmo Nexo Premium')}):</span>
                  <span class="font-mono-num font-bold text-slate-900 dark:text-white">${formatBRL(activePkg.price)}</span>
                </div>
                ${
                  activeAddon.price > 0
                    ? `
                  <div class="flex items-center justify-between gap-2 text-slate-600 dark:text-zinc-300">
                    <span>${escapeHtml(sim.addonLineLabel)} (${escapeHtml(activeAddon.name)}):</span>
                    <span class="font-mono-num font-bold text-amber-600 dark:text-amber-400">+ ${formatBRL(activeAddon.price)}</span>
                  </div>
                `
                    : ''
                }
                ${
                  state.hasReferralDiscount
                    ? `
                  <div class="flex items-center justify-between gap-2 text-emerald-600 dark:text-emerald-400 font-medium">
                    <span>${escapeHtml(sim.referralLineLabel)}</span>
                    <span class="font-mono-num font-bold">- R$ 25,00</span>
                  </div>
                `
                    : ''
                }
              </div>

              <!-- Total Row -->
              <div class="py-4 flex items-center justify-between gap-3">
                <div>
                  <div class="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">${escapeHtml(sim.totalLabel)}</div>
                  <div class="text-[11px] text-slate-500 dark:text-zinc-400">${escapeHtml(sim.totalSub)}</div>
                </div>
                <div class="font-display font-black font-mono-num text-2xl sm:text-3xl text-amber-500 dark:text-amber-400">
                  ${formatBRL(total)}
                </div>
              </div>

              <!-- Deliverables Grid -->
              <div class="pt-3 border-t border-slate-200 dark:border-white/10">
                <div class="text-[10px] font-bold tracking-[0.14em] uppercase text-slate-500 dark:text-zinc-400 mb-3">
                  ${escapeHtml(sim.quarterHeading)}
                </div>
                <div class="grid grid-cols-2 gap-2.5">
                  <div class="p-3 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#16171F]">
                    <div class="font-display font-extrabold font-mono-num text-sm text-slate-900 dark:text-white">${escapeHtml(deliverables.googleUpdates)}</div>
                    <div class="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">${escapeHtml(sim.googleUpdatesLabel)}</div>
                  </div>
                  <div class="p-3 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#16171F]">
                    <div class="font-display font-extrabold text-sm text-slate-900 dark:text-white leading-snug">${escapeHtml(deliverables.youtubeShorts)}</div>
                    <div class="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">${escapeHtml(sim.youtubeShortsLabel)}</div>
                  </div>
                  <div class="p-3 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#16171F]">
                    <div class="font-display font-extrabold text-sm text-slate-900 dark:text-white leading-snug">${escapeHtml(deliverables.images)}</div>
                    <div class="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">${escapeHtml(sim.imagesLabel)}</div>
                  </div>
                  <div class="p-3 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#16171F]">
                    <div class="font-display font-extrabold text-sm text-slate-900 dark:text-white leading-snug">${escapeHtml(deliverables.videos)}</div>
                    <div class="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">${escapeHtml(sim.videosLabel)}</div>
                  </div>
                </div>

                ${
                  deliverables.socialPosts
                    ? `
                  <div class="mt-2.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#16171F] flex items-center justify-between gap-2 text-xs">
                    <span class="text-slate-600 dark:text-zinc-300">${escapeHtml(sim.socialPostsLabel)}</span>
                    <span class="font-display font-bold font-mono-num text-slate-900 dark:text-white">${escapeHtml(deliverables.socialPosts)}</span>
                  </div>
                `
                    : ''
                }

                <div class="mt-2.5 px-3.5 py-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300">
                  <span class="text-amber-500">${ICONS.globe}</span>
                  <span>${escapeHtml(deliverables.domainNote)}</span>
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="mt-5 space-y-2.5">
                <a
                  href="${whatsappUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors shadow-md shadow-amber-500/20"
                >
                  ${ICONS.messageCircle}
                  <span>${escapeHtml(sim.sendDirectBtn)}</span>
                </a>
                <div class="grid grid-cols-2 gap-2.5">
                  <a
                    href="${emailUrl}"
                    class="py-2.5 px-3 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#16171F] hover:border-amber-500/50 text-slate-700 dark:text-zinc-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    ${ICONS.mail}
                    <span>${escapeHtml(sim.sendEmailBtn)}</span>
                  </a>
                  <button
                    type="button"
                    data-action="copy-proposal"
                    class="py-2.5 px-3 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#16171F] hover:border-amber-500/50 text-slate-700 dark:text-zinc-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    ${ICONS.copy}
                    <span>${escapeHtml(sim.copySummaryBtn)}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderReferralSection(): string {
  const rf = TRANSLATIONS[state.lang].referralSection;
  const count = state.referralCount;
  const friendLabel = count === 1 ? rf.friendSingular : rf.friendPlural;
  const trimesterLabel = count === 1 ? rf.trimesterSingular : rf.trimesterPlural;
  const discountGiven = formatBRL(count * 25);
  const progressPct = ((count - 1) / 3) * 100;
  const inviteMsg = rf.buildInviteMessage(count);
  const shareUrl = `${LINKS.whatsapp}?text=${encodeURIComponent(inviteMsg)}`;

  return `
    <section id="indicacao" class="py-14 sm:py-16 border-b border-slate-200/80 dark:border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13] p-6 sm:p-8 lg:p-10">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <!-- Left Info -->
            <div class="lg:col-span-6 space-y-5">
              <div>
                <div class="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400 mb-2">
                  ${ICONS.sparkle}
                  <span>${escapeHtml(rf.kicker)}</span>
                </div>
                <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
                  ${escapeHtml(rf.titleStart)}
                  <span class="text-amber-500 dark:text-amber-400"> ${escapeHtml(rf.titleHighlight)}</span>
                  <span> ${escapeHtml(rf.titleEnd)}</span>
                </h2>
                <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                  ${escapeHtml(rf.subtitle)}
                </p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div class="p-4 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-slate-50/70 dark:bg-[#13141B]">
                  <div class="text-[10px] font-bold tracking-[0.12em] uppercase text-slate-500 dark:text-zinc-400 mb-1">
                    ${escapeHtml(rf.friendLabel)}
                  </div>
                  <div class="font-display font-black font-mono-num text-xl text-amber-500 dark:text-amber-400 mb-1">
                    ${escapeHtml(rf.friendOffer)}
                  </div>
                  <p class="text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                    ${escapeHtml(rf.friendDesc)}
                  </p>
                </div>

                <div class="p-4 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-slate-50/70 dark:bg-[#13141B]">
                  <div class="text-[10px] font-bold tracking-[0.12em] uppercase text-slate-500 dark:text-zinc-400 mb-1">
                    ${escapeHtml(rf.youLabel)}
                  </div>
                  <div class="font-display font-black text-xl text-[#3ee371] mb-1">
                    ${escapeHtml(rf.youOffer)}
                  </div>
                  <p class="text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                    ${escapeHtml(rf.youDesc)}
                  </p>
                </div>
              </div>

              <p class="text-[11px] leading-relaxed text-slate-500 dark:text-zinc-400">
                ${escapeHtml(rf.ruleNote)}
              </p>
            </div>

            <!-- Right Simulator Box -->
            <div class="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-amber-500/40 bg-slate-50/90 dark:bg-[#12131A] p-5 sm:p-6">
              <div class="flex items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-white/10">
                <span class="font-display font-bold text-xs tracking-[0.12em] uppercase text-slate-900 dark:text-white">
                  ${escapeHtml(rf.simTitle)}
                </span>
                <span class="text-xs font-semibold text-amber-600 dark:text-amber-400">
                  ${escapeHtml(rf.simBadge)}
                </span>
              </div>

              <div class="py-5">
                <div class="flex items-center justify-between gap-2 text-xs sm:text-sm mb-3">
                  <span class="text-slate-700 dark:text-zinc-300 font-medium">${escapeHtml(rf.simQuestion)}</span>
                  <span id="ref-count-label" class="font-display font-bold font-mono-num text-amber-600 dark:text-amber-400 whitespace-nowrap">
                    ${count} ${escapeHtml(friendLabel)}
                  </span>
                </div>

                <input
                  id="referral-slider"
                  type="range"
                  min="1"
                  max="4"
                  step="1"
                  value="${count}"
                  aria-label="${escapeHtml(rf.simQuestion)}"
                  class="cosmo-slider"
                  style="background: linear-gradient(to right, #F59E0B 0%, #F59E0B ${progressPct}%, rgba(148,163,184,0.35) ${progressPct}%, rgba(148,163,184,0.35) 100%);"
                />
                <div class="flex items-center justify-between text-[11px] font-mono-num text-slate-500 dark:text-zinc-500 mt-2">
                  <span>1</span>
                  <span>2</span>
                  <span>3</span>
                  <span>4 ${escapeHtml(rf.limitLabel)}</span>
                </div>
              </div>

              <div class="p-4 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13] space-y-2 text-xs sm:text-sm mb-5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-slate-600 dark:text-zinc-400">${escapeHtml(rf.gainsLabel)}</span>
                  <span id="ref-trimesters-value" class="font-display font-bold font-mono-num text-amber-600 dark:text-amber-400">
                    ${count} ${escapeHtml(trimesterLabel)}
                  </span>
                </div>
                <div class="flex items-center justify-between gap-2">
                  <span class="text-slate-600 dark:text-zinc-400">${escapeHtml(rf.discountGivenLabel)}</span>
                  <span id="ref-discount-value" class="font-display font-bold font-mono-num text-slate-900 dark:text-white">
                    ${discountGiven}
                  </span>
                </div>
              </div>

              <div class="space-y-2.5">
                <a
                  id="ref-share-link"
                  href="${shareUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors"
                >
                  ${ICONS.messageCircle}
                  <span>${escapeHtml(rf.shareDirectBtn)}</span>
                </a>
                <button
                  type="button"
                  data-action="copy-invite"
                  class="w-full py-2.5 px-4 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#16171F] hover:border-amber-500/50 text-slate-700 dark:text-zinc-200 font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  ${ICONS.copy}
                  <span>${escapeHtml(rf.copyInviteBtn)}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderContactSection(): string {
  const ct = TRANSLATIONS[state.lang].contactSection;
  const socialIcons = [ICONS.instagram, ICONS.facebook, ICONS.youtube, ICONS.mail];

  return `
    <section id="contato" class="py-14 sm:py-16 border-b border-slate-200/80 dark:border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-10">
          <div class="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400 mb-2">
            ${ICONS.sparkle}
            <span>${escapeHtml(ct.kicker)}</span>
          </div>
          <h2 class="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
            ${escapeHtml(ct.titleStart)}
            <span class="text-amber-500 dark:text-amber-400"> ${escapeHtml(ct.titleHighlight)}</span>
          </h2>
          <p class="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
            ${escapeHtml(ct.subtitle)}
          </p>
        </div>

        <!-- Featured Google Business Card -->
        <div class="rounded-2xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13] p-5 sm:p-6 mb-5 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div class="flex items-start sm:items-center gap-4">
            <div class="w-12 h-12 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center shrink-0">
              ${ICONS.googleG}
            </div>
            <div>
              <div class="flex flex-wrap items-center gap-2 text-[11px] font-bold mb-1">
                <span class="text-emerald-600 dark:text-emerald-400 tracking-wider uppercase">${escapeHtml(ct.googleBadge)}</span>
                <span class="text-slate-400 dark:text-zinc-600">·</span>
                <span class="text-amber-600 dark:text-amber-400">${escapeHtml(ct.googleRating)}</span>
              </div>
              <h3 class="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                ${escapeHtml(ct.googleTitle)}
              </h3>
              <p class="text-xs sm:text-[13px] text-slate-600 dark:text-zinc-400 mt-0.5">
                ${escapeHtml(ct.googleDesc)}
              </p>
            </div>
          </div>

          <a
            href="${LINKS.googleBusiness}"
            target="_blank"
            rel="noopener noreferrer"
            class="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-extrabold text-xs tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 text-center"
          >
            ${escapeHtml(ct.googleCta)}
          </a>
        </div>

        <!-- 4 Social/Contact Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          ${ct.cards
            .map(
              (card, idx) => `
            <a
              href="${card.href}"
              ${card.external ? 'target="_blank" rel="noopener noreferrer"' : ''}
              class="group p-5 rounded-2xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13] hover:border-amber-500/60 dark:hover:border-amber-400/70 transition-colors flex flex-col justify-between"
            >
              <div class="flex items-start justify-between gap-2 mb-4">
                <div class="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#171822] text-slate-700 dark:text-zinc-300 group-hover:text-amber-500 flex items-center justify-center transition-colors">
                  ${socialIcons[idx]}
                </div>
                <span class="text-slate-400 dark:text-zinc-500 group-hover:text-amber-500 transition-colors">
                  ${ICONS.externalLink}
                </span>
              </div>
              <div>
                <div class="text-xs font-medium text-slate-500 dark:text-zinc-400">${escapeHtml(card.title)}</div>
                <div class="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white mt-0.5 break-all">
                  ${escapeHtml(card.handle)}
                </div>
                <div class="text-xs text-slate-500 dark:text-zinc-400 mt-1">
                  ${escapeHtml(card.desc)}
                </div>
              </div>
            </a>
          `
            )
            .join('')}
        </div>

        <!-- FAQ Accordion (between social cards and Erick Lysander) -->
        <div class="max-w-4xl mx-auto mb-10">
          <div class="text-center mb-5">
            <div class="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400 mb-1.5">
              ${ICONS.sparkle}
              <span>${escapeHtml(ct.faq.kicker)}</span>
            </div>
            <h3 class="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white">
              ${escapeHtml(ct.faq.title)}
            </h3>
          </div>

          <div class="space-y-3">
            ${ct.faq.items
              .map((item, idx) => {
                const isOpen = state.openFaqIndex === idx;
                return `
                <div class="rounded-2xl border transition-colors overflow-hidden ${
                  isOpen
                    ? 'border-amber-500 bg-white dark:bg-[#11100C] shadow-md shadow-amber-500/10'
                    : 'border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13] hover:border-amber-500/60 dark:hover:border-amber-400/70'
                }">
                  <button
                    type="button"
                    data-action="toggle-faq"
                    data-faq-index="${idx}"
                    aria-expanded="${isOpen}"
                    class="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span class="font-display font-bold text-sm sm:text-base ${
                      isOpen ? 'text-amber-600 dark:text-amber-400' : 'text-slate-900 dark:text-white'
                    }">
                      ${escapeHtml(item.question)}
                    </span>
                    <span class="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-amber-500 text-slate-950 rotate-180'
                        : 'bg-slate-100 dark:bg-[#171822] text-slate-600 dark:text-zinc-300'
                    }">
                      ${ICONS.chevronDown}
                    </span>
                  </button>
                  ${
                    isOpen
                      ? `
                    <div class="px-5 pb-5 pt-1 border-t border-slate-200/80 dark:border-white/10 space-y-3 text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-zinc-300 animate-panel">
                      ${item.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
                      ${
                        item.summaryTitle && item.summaryPoints
                          ? `
                        <div class="pt-2 border-t border-slate-200/70 dark:border-white/10">
                          <div class="font-display font-bold text-slate-900 dark:text-white mb-1.5">
                            ${escapeHtml(item.summaryTitle)}
                          </div>
                          <ul class="space-y-1.5">
                            ${item.summaryPoints
                              .map(
                                (pt) => `
                              <li class="flex items-start gap-2">
                                <span class="text-amber-500 mt-0.5">${ICONS.check}</span>
                                <span>${escapeHtml(pt)}</span>
                              </li>
                            `
                              )
                              .join('')}
                          </ul>
                        </div>
                      `
                          : ''
                      }
                    </div>
                  `
                      : ''
                  }
                </div>
              `;
              })
              .join('')}
          </div>
        </div>

        <!-- Strategist Card: ERICK LYSANDER -->
        <div class="max-w-2xl mx-auto rounded-2xl border border-amber-500/40 bg-white dark:bg-[#100E0A] p-6 sm:p-7 shadow-lg shadow-amber-500/5">
          <div class="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            ${ICONS.erickAvatar}
            <div class="flex-1">
              <h3 class="font-display font-extrabold text-xl text-slate-900 dark:text-white tracking-wide">
                ${escapeHtml(ct.strategist.name)}
              </h3>
              <div class="text-xs font-bold text-amber-600 dark:text-amber-400 mt-0.5">
                ${escapeHtml(ct.strategist.role)}
              </div>
              <p class="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-zinc-300">
                ${escapeHtml(ct.strategist.bio)}
              </p>
              <div class="mt-4">
                <a
                  href="${LINKS.whatsapp}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-xs tracking-wide transition-colors"
                >
                  ${ICONS.messageCircle}
                  <span>${escapeHtml(ct.strategist.whatsappLabel)}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderFooter(): string {
  const ft = TRANSLATIONS[state.lang].footer;

  return `
    <footer class="bg-slate-100/70 dark:bg-[#050507] pt-12 pb-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-200 dark:border-white/10">
          <!-- Col 1: Brand -->
          <div class="md:col-span-4 space-y-4">
            <a href="#top" class="inline-flex items-center gap-2.5">
              ${ICONS.brandLogo}
              <div class="flex flex-col leading-none">
                <span class="font-display font-extrabold tracking-wider text-sm text-slate-900 dark:text-white">COSMO NOVA</span>
                <span class="font-display font-bold tracking-[0.26em] text-[10px] text-amber-600 dark:text-amber-400 mt-0.5">TECH</span>
              </div>
            </a>
            <p class="text-xs leading-relaxed text-slate-600 dark:text-[#ffffff] max-w-sm">
              ${escapeHtml(ft.brandDesc)}
            </p>
            <div class="flex items-center gap-2">
              <a href="${LINKS.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="w-8 h-8 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E0F14] text-slate-600 dark:text-[#ffffff] hover:text-amber-500 flex items-center justify-center transition-colors">
                ${ICONS.instagram.replace('w-5 h-5', 'w-4 h-4')}
              </a>
              <a href="${LINKS.facebook}" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="w-8 h-8 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E0F14] text-slate-600 dark:text-[#ffffff] hover:text-amber-500 flex items-center justify-center transition-colors">
                ${ICONS.facebook.replace('w-5 h-5', 'w-4 h-4')}
              </a>
              <a href="${LINKS.youtube}" target="_blank" rel="noopener noreferrer" aria-label="YouTube" class="w-8 h-8 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E0F14] text-slate-600 dark:text-[#ffffff] hover:text-amber-500 flex items-center justify-center transition-colors">
                ${ICONS.youtube.replace('w-5 h-5', 'w-4 h-4')}
              </a>
              <a href="mailto:${LINKS.email}" aria-label="Email" class="w-8 h-8 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E0F14] text-slate-600 dark:text-[#ffffff] hover:text-amber-500 flex items-center justify-center transition-colors">
                ${ICONS.mail}
              </a>
            </div>
          </div>

          <!-- Col 2: Navigation -->
          <div class="md:col-span-4">
            <h4 class="text-[11px] font-bold tracking-[0.14em] uppercase text-slate-900 dark:text-white mb-4">
              ${escapeHtml(ft.navTitle)}
            </h4>
            <ul class="space-y-2.5 text-xs text-slate-600 dark:text-[#ffffff]">
              ${ft.navLinks
                .map(
                  (link) => `
                <li>
                  ${
                    link.external
                      ? `<a href="${link.href}" target="_blank" rel="noopener noreferrer" class="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">${escapeHtml(link.label)}</a>`
                      : `<a href="${link.href}" data-scroll="${link.href}" class="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">${escapeHtml(link.label)}</a>`
                  }
                </li>
              `
                )
                .join('')}
            </ul>
          </div>

          <!-- Col 3: Location & Verification -->
          <div class="md:col-span-4">
            <h4 class="text-[11px] font-bold tracking-[0.14em] uppercase text-slate-900 dark:text-white mb-4">
              ${escapeHtml(ft.locTitle)}
            </h4>
            <div class="p-4 rounded-xl border border-slate-200 dark:border-amber-500/40 bg-white dark:bg-[#0D0E13]">
              <div class="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white mb-1.5">
                <span class="text-amber-500">${ICONS.mapPin.replace('w-5 h-5', 'w-4 h-4')}</span>
                <span>${escapeHtml(ft.locSub)}</span>
              </div>
              <p class="text-[11px] leading-relaxed text-slate-600 dark:text-[#ffffff] mb-3">
                ${escapeHtml(ft.locDesc)}
              </p>
              <a
                href="${LINKS.googleBusiness}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-[11px] transition-colors"
              >
                ${escapeHtml(ft.locBtn)}
              </a>
            </div>
          </div>
        </div>

        <!-- Bottom Bar -->
        <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500 dark:text-zinc-500">
          <div class="text-slate-700 dark:text-[#ffffff]">${escapeHtml(ft.copyright)}</div>
          <div class="text-center sm:text-right">
            <span class="text-slate-800 dark:text-[#ffffff]">${escapeHtml(ft.taglineStart)}</span> •
            <span class="text-amber-600 dark:text-amber-400 font-semibold">${escapeHtml(ft.taglineHighlight)}</span>
          </div>
        </div>
      </div>
    </footer>
  `;
}

function renderApp(): void {
  const root = document.getElementById('app');
  if (!root) return;

  root.innerHTML = `
    ${renderHeader()}
    <main>
      ${renderHero()}
      ${renderDilemmasSection()}
      ${renderPresenceSection()}
      ${renderPackagesSection()}
      ${renderSimulatorSection()}
      ${renderReferralSection()}
      ${renderContactSection()}
    </main>
    ${renderFooter()}
  `;

  bindEvents();
}

function bindEvents(): void {
  const root = document.getElementById('app');
  if (!root) return;

  // Smooth scroll anchor links
  root.querySelectorAll<HTMLAnchorElement>('a[data-scroll]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = anchor.getAttribute('data-scroll');
      if (target) {
        e.preventDefault();
        state.mobileMenuOpen = false;
        renderApp();
        scrollToSection(target);
      }
    });
  });

  // Action buttons
  root.querySelectorAll<HTMLElement>('[data-action]').forEach((el) => {
    el.addEventListener('click', () => {
      const action = el.getAttribute('data-action');
      if (!action) return;

      switch (action) {
        case 'set-lang': {
          const lang = el.getAttribute('data-lang') as Lang | null;
          if (lang && lang !== state.lang) {
            state.lang = lang;
            applyLangToDocument(lang);
            renderApp();
          }
          break;
        }
        case 'toggle-theme': {
          state.theme = state.theme === 'dark' ? 'light' : 'dark';
          applyThemeToDocument(state.theme);
          renderApp();
          break;
        }
        case 'toggle-mobile-menu': {
          state.mobileMenuOpen = !state.mobileMenuOpen;
          renderApp();
          break;
        }
        case 'select-dilemma': {
          const dilemma = el.getAttribute('data-dilemma') as DilemmaId | null;
          if (dilemma) {
            if (dilemma !== state.activeDilemma) {
              state.activeDilemma = dilemma;
              renderApp();
            }
            if (window.matchMedia('(max-width: 1023px)').matches) {
              requestAnimationFrame(() => {
                const diagnosisCard = document.querySelector<HTMLElement>(
                  '#dilemma-diagnosis-panel > div:first-child'
                );
                diagnosisCard?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              });
            }
          }
          break;
        }
        case 'configure-recommended': {
          const pkgId = el.getAttribute('data-package') as PackageId | null;
          if (pkgId) {
            state.selectedPackage = pkgId;
            renderApp();
            scrollToSection('#simulador');
          }
          break;
        }
        case 'select-showcase-tab': {
          const tab = el.getAttribute('data-tab') as ShowcaseTabId | null;
          if (tab && tab !== state.activeShowcaseTab) {
            state.activeShowcaseTab = tab;
            renderApp();
          }
          break;
        }
        case 'set-pricing-tab': {
          const tab = el.getAttribute('data-tab') as PricingTabId | null;
          if (tab && tab !== state.pricingTab) {
            state.pricingTab = tab;
            renderApp();
          }
          break;
        }
        case 'pick-package-and-scroll': {
          const pkgId = el.getAttribute('data-package') as PackageId | null;
          if (pkgId) {
            state.selectedPackage = pkgId;
            renderApp();
            scrollToSection('#simulador');
          }
          break;
        }
        case 'pick-addon-and-scroll': {
          const addonId = el.getAttribute('data-addon') as ModuleId | null;
          if (addonId) {
            state.selectedModule = addonId;
            renderApp();
            scrollToSection('#simulador');
          }
          break;
        }
        case 'sim-select-package': {
          const pkgId = el.getAttribute('data-package') as PackageId | null;
          if (pkgId) {
            if (pkgId !== state.selectedPackage) {
              state.selectedPackage = pkgId;
              renderApp();
            }
            requestAnimationFrame(() => {
              const addonStep = document.getElementById('sim-addon-step');
              addonStep?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
          }
          break;
        }
        case 'sim-select-addon': {
          const addonId = el.getAttribute('data-addon') as ModuleId | null;
          if (addonId) {
            if (addonId !== state.selectedModule) {
              state.selectedModule = addonId;
              renderApp();
            }
            if (window.matchMedia('(max-width: 767px)').matches) {
              requestAnimationFrame(() => {
                const summaryCard = document.getElementById('sim-proposal-summary');
                summaryCard?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              });
            }
          }
          break;
        }
        case 'toggle-referral-discount': {
          state.hasReferralDiscount = !state.hasReferralDiscount;
          renderApp();
          break;
        }
        case 'copy-proposal': {
          const copy = TRANSLATIONS[state.lang];
          const sim = copy.simulatorSection;
          const packages = copy.packagesSection.packages;
          const activePkg = packages.find((p) => p.id === state.selectedPackage) || packages[0];
          const activeAddon = sim.addons.find((a) => a.id === state.selectedModule) || sim.addons[0];
          const total = activePkg.price + activeAddon.price - (state.hasReferralDiscount ? 25 : 0);
          const deliverables = sim.getDeliverables(activePkg.id, activeAddon.id);
          const text = sim.buildProposalMessage({
            pkgName: activePkg.name,
            pkgPrice: activePkg.price,
            addonName: activeAddon.name,
            addonPrice: activeAddon.price,
            hasReferral: state.hasReferralDiscount,
            total,
            deliverables,
          });
          copyToClipboard(text, sim.copiedToast);
          break;
        }
        case 'copy-invite': {
          const rf = TRANSLATIONS[state.lang].referralSection;
          copyToClipboard(rf.buildInviteMessage(state.referralCount), rf.copiedInviteToast);
          break;
        }
        case 'toggle-faq': {
          const idxAttr = el.getAttribute('data-faq-index');
          const idx = idxAttr !== null ? Number(idxAttr) : NaN;
          if (!Number.isNaN(idx)) {
            state.openFaqIndex = state.openFaqIndex === idx ? null : idx;
            renderApp();
          }
          break;
        }
      }
    });
  });

  // Live Range Slider update without full DOM re-render during drag
  const slider = document.getElementById('referral-slider') as HTMLInputElement | null;
  if (slider) {
    slider.addEventListener('input', () => {
      const val = Number(slider.value) || 2;
      state.referralCount = Math.min(4, Math.max(1, val));

      const rf = TRANSLATIONS[state.lang].referralSection;
      const friendLabel = state.referralCount === 1 ? rf.friendSingular : rf.friendPlural;
      const trimesterLabel = state.referralCount === 1 ? rf.trimesterSingular : rf.trimesterPlural;
      const progressPct = ((state.referralCount - 1) / 3) * 100;

      slider.style.background = `linear-gradient(to right, #F59E0B 0%, #F59E0B ${progressPct}%, rgba(148,163,184,0.35) ${progressPct}%, rgba(148,163,184,0.35) 100%)`;

      const countEl = document.getElementById('ref-count-label');
      if (countEl) countEl.textContent = `${state.referralCount} ${friendLabel}`;

      const trimEl = document.getElementById('ref-trimesters-value');
      if (trimEl) trimEl.textContent = `${state.referralCount} ${trimesterLabel}`;

      const discEl = document.getElementById('ref-discount-value');
      if (discEl) discEl.textContent = formatBRL(state.referralCount * 25);

      const shareLink = document.getElementById('ref-share-link') as HTMLAnchorElement | null;
      if (shareLink) {
        shareLink.href = `${LINKS.whatsapp}?text=${encodeURIComponent(rf.buildInviteMessage(state.referralCount))}`;
      }
    });
  }
}

// Initialize
applyThemeToDocument(state.theme);
applyLangToDocument(state.lang);
renderApp();
