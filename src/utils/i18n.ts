import { useState, useEffect } from 'react';

export type Language = 'pt' | 'en' | 'es';

export const getSavedLanguage = (): Language => {
  try {
    const saved = localStorage.getItem('cosmo_lang');
    if (saved === 'en' || saved === 'es' || saved === 'pt') {
      return saved;
    }
  } catch (e) {
    // ignore
  }
  return 'pt';
};

let activeObserver: MutationObserver | null = null;
let isTranslating = false;

const translateElement = (el: HTMLElement, lang: Language) => {
  const translation = el.getAttribute(`data-${lang}`);
  if (translation === null || translation === undefined || translation === '') {
    return;
  }

  // 1. If element has no child elements (pure leaf node)
  if (el.children.length === 0) {
    if (el.textContent !== translation) {
      el.textContent = translation;
    }
    return;
  }

  // 2. If translation contains HTML tags (e.g. <strong>, <span>, etc.)
  if (translation.includes('<')) {
    if (el.innerHTML !== translation) {
      el.innerHTML = translation;
    }
    return;
  }

  // 3. If element has child elements
  const hasChildWithData = el.querySelector('[data-pt]');
  if (!hasChildWithData) {
    // If element contains an icon or SVG plus direct text node, update the text node
    let replacedTextNode = false;
    for (let i = 0; i < el.childNodes.length; i++) {
      const child = el.childNodes[i];
      if (child.nodeType === Node.TEXT_NODE && child.nodeValue && child.nodeValue.trim().length > 0) {
        if (child.nodeValue !== translation) {
          child.nodeValue = translation;
        }
        replacedTextNode = true;
        break;
      }
    }
    if (!replacedTextNode && el.textContent !== translation) {
      el.textContent = translation;
    }
  }
};

export const translateAllDOM = (lang: Language): void => {
  if (typeof document === 'undefined') return;

  isTranslating = true;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es-ES' : 'en-US';

  const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-pt]'));

  // Sort deepest first so children get translated before parent containers
  elements.sort((a, b) => {
    let depthA = 0;
    let currA = a.parentElement;
    while (currA) { depthA++; currA = currA.parentElement; }
    let depthB = 0;
    let currB = b.parentElement;
    while (currB) { depthB++; currB = currB.parentElement; }
    return depthB - depthA;
  });

  elements.forEach((el) => {
    translateElement(el, lang);
  });

  isTranslating = false;
};

export const applyLanguage = (lang: Language): void => {
  try {
    localStorage.setItem('cosmo_lang', lang);
  } catch (e) {
    // ignore
  }

  if (typeof document !== 'undefined') {
    if (activeObserver) activeObserver.disconnect();
    translateAllDOM(lang);
    if (activeObserver) {
      activeObserver.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    }

    // Run again on next frame and after brief delay to catch any React re-render passes
    requestAnimationFrame(() => {
      if (activeObserver) activeObserver.disconnect();
      translateAllDOM(lang);
      if (activeObserver) {
        activeObserver.observe(document.body, {
          childList: true,
          subtree: true,
          characterData: true,
        });
      }
    });
    setTimeout(() => {
      if (activeObserver) activeObserver.disconnect();
      translateAllDOM(lang);
      if (activeObserver) {
        activeObserver.observe(document.body, {
          childList: true,
          subtree: true,
          characterData: true,
        });
      }
    }, 60);

    // MutationObserver to ensure any dynamically inserted nodes get translated
    if (!activeObserver && typeof MutationObserver !== 'undefined') {
      activeObserver = new MutationObserver(() => {
        if (isTranslating) return;
        const current = getSavedLanguage();
        if (current !== 'pt') {
          if (activeObserver) activeObserver.disconnect();
          translateAllDOM(current);
          if (activeObserver && typeof document !== 'undefined') {
            activeObserver.observe(document.body, {
              childList: true,
              subtree: true,
              characterData: true,
            });
          }
        }
      });

      activeObserver.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    }
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('cosmo_lang_changed', { detail: { lang } }));
  }
};

export const useCosmoLanguage = () => {
  const [currentLang, setCurrentLang] = useState<Language>(getSavedLanguage);

  const changeLanguage = (lang: Language) => {
    setCurrentLang(lang);
    applyLanguage(lang);
  };

  const t = (pt: string, en: string, es: string): string => {
    if (currentLang === 'en') return en;
    if (currentLang === 'es') return es;
    return pt;
  };

  useEffect(() => {
    const saved = getSavedLanguage();
    setCurrentLang(saved);
    if (saved !== 'pt') {
      setTimeout(() => {
        applyLanguage(saved);
      }, 30);
    }

    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<{ lang: Language }>;
      if (customEvent.detail?.lang) {
        setCurrentLang(customEvent.detail.lang);
      }
    };

    window.addEventListener('cosmo_lang_changed', handler);
    return () => window.removeEventListener('cosmo_lang_changed', handler);
  }, []);

  return { currentLang, changeLanguage, t };
};
