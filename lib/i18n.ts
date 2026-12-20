export type Locale = 'de' | 'en'

export const siteUrl = 'https://devaix.com'

export const routes = {
  de: { home: '/', imprint: '/impressum', privacy: '/datenschutz' },
  en: { home: '/en', imprint: '/en/legal-notice', privacy: '/en/privacy' },
} as const

export type RouteKey = keyof (typeof routes)['de']

export function sectionHref(locale: Locale, anchor: string) {
  const home = routes[locale].home
  return home === '/' ? `/#${anchor}` : `${home}#${anchor}`
}

const de = {
  htmlLang: 'de',
  ogLocale: 'de_DE',
  meta: {
    title: 'DevAix – Smarte Apps für E-Commerce & Web aus Aachen',
    description:
      'DevAix entwickelt maßgeschneiderte Webanwendungen und Shopify-Apps aus Aachen. Intelligent, performant und zukunftssicher – z. B. Mergify für Order & Customer Merge.',
    imageAlt: 'Dashboard einer DevAix Webanwendung',
  },
  a11y: {
    skip: 'Zum Inhalt springen',
    home: 'DevAix Startseite',
    mainNav: 'Hauptnavigation',
    mobileNav: 'Mobile Navigation',
    language: 'Sprache wählen',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    newTab: '(öffnet in neuem Tab)',
    breadcrumb: 'Brotkrumen',
    legal: 'Rechtliches',
    tech: 'Technologien',
    love: 'Liebe',
  },
  nav: { apps: 'Apps', studio: 'Studio', contact: 'Kontakt', blog: 'Blog', cta: 'Kontakt aufnehmen' },
  hero: {
    titleA: 'Smarte Apps für',
    titleB: 'E-Commerce & Web',
    lead: 'Maßgeschneiderte Webanwendungen und Shopify-Lösungen aus Aachen. Intelligent. Performant. Zukunftssicher.',
    primary: 'Unsere Apps',
    secondary: 'Über das Studio',
    imageAlt: 'Analyse-Dashboard einer von DevAix entwickelten Webanwendung mit Umsatzdiagramm und Kennzahlen',
  },
  flagship: {
    heading: 'Unser Flaggschiff für Shopify',
    subtitle: 'Order & Customer Merge',
    type: 'Shopify App',
    features: [
      'Bestellungen & Kundenprofile automatisch zusammenführen',
      'Duplikate vermeiden & Datenqualität sichern',
      'Nahtlose Shopify Admin-Integration',
    ],
    ctaShort: 'Shopify App Store',
    ctaLong: 'Im Shopify App Store ansehen',
    appDescription:
      'Shopify App zum automatischen Zusammenführen von Bestellungen und Kundenprofilen, zur Vermeidung von Duplikaten und für saubere Datenqualität.',
  },
  studio: { madeIn: 'Made in Aachen', with: 'with', origin: 'Entwickelt im Herzen von Aachen' },
  footer: { imprint: 'Impressum', privacy: 'Datenschutz' },
  legal: { back: 'Zur Startseite', updated: 'Stand', updatedValue: 'Dezember 2026' },
}

export type Dictionary = typeof de

const en: Dictionary = {
  htmlLang: 'en',
  ogLocale: 'en_US',
  meta: {
    title: 'DevAix – Smart Apps for E-Commerce & Web from Aachen',
    description:
      'DevAix builds custom web applications and Shopify apps in Aachen, Germany. Intelligent, performant and future-proof – including Mergify for order & customer merging.',
    imageAlt: 'Dashboard of a DevAix web application',
  },
  a11y: {
    skip: 'Skip to content',
    home: 'DevAix home',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    language: 'Choose language',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    newTab: '(opens in a new tab)',
    breadcrumb: 'Breadcrumb',
    legal: 'Legal',
    tech: 'Technologies',
    love: 'love',
  },
  nav: { apps: 'Apps', studio: 'Studio', contact: 'Contact', blog: 'Blog', cta: 'Get in touch' },
  hero: {
    titleA: 'Smart apps for',
    titleB: 'e-commerce & web',
    lead: 'Custom web applications and Shopify solutions from Aachen, Germany. Intelligent. Performant. Future-proof.',
    primary: 'Our apps',
    secondary: 'About the studio',
    imageAlt: 'Analytics dashboard of a web application built by DevAix, showing a revenue chart and key metrics',
  },
  flagship: {
    heading: 'Our flagship for Shopify',
    subtitle: 'Order & Customer Merge',
    type: 'Shopify app',
    features: [
      'Automatically merge orders & customer profiles',
      'Prevent duplicates & keep your data clean',
      'Seamless Shopify admin integration',
    ],
    ctaShort: 'Shopify App Store',
    ctaLong: 'View in the Shopify App Store',
    appDescription:
      'Shopify app that automatically merges orders and customer profiles, prevents duplicates and keeps your store data clean.',
  },
  studio: { madeIn: 'Made in Aachen', with: 'with', origin: 'Built in the heart of Aachen' },
  footer: { imprint: 'Legal notice', privacy: 'Privacy policy' },
  legal: { back: 'Back to home', updated: 'Last updated', updatedValue: 'December 2026' },
}

const dictionaries: Record<Locale, Dictionary> = { de, en }

export function getDictionary(locale: Locale) {
  return dictionaries[locale]
}

export function languageAlternates(key: RouteKey) {
  return {
    'de-DE': routes.de[key],
    'en-US': routes.en[key],
    'x-default': routes.de[key],
  }
}
