export type Locale = 'de' | 'en';

export const localeLabels = {
  de: {
    language: 'Sprache',
    home: 'Start',
    skip: 'Zum Inhalt springen',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    primaryNav: 'Hauptnavigation',
    breadcrumbs: 'Brotkrümelnavigation',
  },
  en: {
    language: 'Language',
    home: 'Home',
    skip: 'Skip to content',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    primaryNav: 'Primary navigation',
    breadcrumbs: 'Breadcrumb navigation',
  },
} as const;

export const serviceSlugMap: Record<string, string> = {
  'gartenbau-gartengestaltung': 'garden-design',
  'pflaster-wegearbeiten': 'paving-pathways',
  terrassenbau: 'patio-construction',
  'zaunbau-sichtschutz': 'fencing-privacy',
  'rasen-rollrasen': 'lawns-turf',
  'bagger-erdarbeiten': 'excavation-earthworks',
  'gartenpflege-hecken-baumpflege': 'garden-hedge-tree-care',
};

export const projectSlugMap: Record<string, string> = {
  'vorgarten-mit-klarem-zugang': 'structured-front-garden',
  'terrasse-als-neuer-mittelpunkt': 'patio-new-centrepiece',
  'garten-neu-geordnet': 'reorganised-garden',
};

export const reverseSlugMap = (map: Record<string, string>, translatedSlug: string) =>
  Object.entries(map).find(([, value]) => value === translatedSlug)?.[0];

