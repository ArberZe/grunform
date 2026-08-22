import { media, type MediaAsset } from './media';

export interface Project {
  slug: string;
  title: string;
  locality: string;
  services: string[];
  summary: string;
  challenge: string;
  result: string;
  coverImage: MediaAsset;
  gallery: MediaAsset[];
  completionDate?: string;
  isPlaceholder: boolean;
  seoTitle: string;
  seoDescription: string;
}

export const projects: Project[] = [
  {
    slug: 'vorgarten-mit-klarem-zugang',
    title: 'Einfahrt und Vorgarten sauber verbunden',
    locality: 'Regionales Kundenprojekt',
    services: ['Pflasterarbeiten', 'Rollrasen', 'Gartengestaltung'],
    summary: 'Eine großzügige Pflasterfläche mit klar angeschlossener Rasenfläche für einen geordneten, pflegeleichten Vorgarten.',
    challenge: 'Pflasterfläche, Zugang und Grünbereich sollten funktional zusammenwirken und an den Grundstücksrändern sauber abschließen.',
    result: 'Ein gleichmäßiges Pflasterbild schafft eine belastbare Zufahrt. Die neue Rasenfläche setzt einen ruhigen grünen Kontrast und verbindet die Einfahrt mit dem Vorgarten.',
    coverImage: media.driveway,
    gallery: [media.garagePaving, media.pavingDetail],
    isPlaceholder: false,
    seoTitle: 'Pflasterarbeiten & Rollrasen | Grünform Projekt',
    seoDescription: 'Authentisches Grünform Projekt mit Pflasterarbeiten, Einfahrt und neuer Rasenfläche in der Region Aichtal und Stuttgart.',
  },
  {
    slug: 'terrasse-als-neuer-mittelpunkt',
    title: 'Gartenweg mit Rollrasen und Trittplatten',
    locality: 'Regionales Kundenprojekt',
    services: ['Rollrasen', 'Trittplatten', 'Zierkies'],
    summary: 'Frisches Grün und ein klar geführter Weg aus großformatigen Platten und dunklem Zierkies.',
    challenge: 'Der schmale Gartenbereich benötigte eine robuste, gut begehbare Verbindung und eine gleichmäßige Grünfläche mit sauberen Übergängen.',
    result: 'Rollrasen, Trittplatten und Zierkies gliedern die Fläche klar. Die Materialien schaffen einen pflegeleichten Weg und ein ruhiges Gesamtbild.',
    coverImage: media.finishedTurf,
    gallery: [media.turfPath, media.raisedBed, media.freshTurf, media.pavingDetail],
    isPlaceholder: false,
    seoTitle: 'Rollrasen & Gartenweg | Grünform Projekt',
    seoDescription: 'Authentisches Grünform Projekt mit Rollrasen, Trittplatten und Zierkies für einen klar gestalteten Gartenweg.',
  },
  {
    slug: 'garten-neu-geordnet',
    title: 'Doppelstabmattenzaun sauber gesetzt',
    locality: 'Regionales Kundenprojekt',
    services: ['Zaunbau', 'Doppelstabmatten', 'Gartengrenze'],
    summary: 'Ein anthrazitfarbener Metallzaun, präzise an Grundstück, Bepflanzung und vorhandene Wege angepasst.',
    challenge: 'Die Gartengrenze sollte dauerhaft eingefasst werden, ohne bestehende Pflanzen und die Nutzung der angrenzenden Bereiche unnötig einzuschränken.',
    result: 'Gerade Zaunverläufe, stabile Pfosten und sorgfältig ausgeführte Ecken schaffen eine klare, robuste Grundstücksgrenze.',
    coverImage: media.fenceGarden,
    gallery: [media.fenceBoundary, media.fenceLine, media.fencePost, media.fencePlanting, media.fenceCorner, media.fenceWork],
    isPlaceholder: false,
    seoTitle: 'Doppelstabmattenzaun | Grünform Projekt',
    seoDescription: 'Authentisches Grünform Zaunbauprojekt mit anthrazitfarbenen Doppelstabmatten und sauber gesetzten Pfosten.',
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

