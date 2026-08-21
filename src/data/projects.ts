export interface Project {
  slug: string;
  title: string;
  locality: string;
  services: string[];
  summary: string;
  challenge: string;
  result: string;
  coverVisual: 'courtyard' | 'terrace' | 'garden';
  gallery: string[];
  completionDate?: string;
  isPlaceholder: boolean;
  seoTitle: string;
  seoDescription: string;
}

export const projects: Project[] = [
  {
    slug: 'vorgarten-mit-klarem-zugang',
    title: 'Vorgarten mit klarem Zugang',
    locality: 'Raum Aichtal',
    services: ['Gartengestaltung', 'Pflasterarbeiten', 'Bepflanzung'],
    summary: 'Eine übersichtliche Eingangssituation mit klaren Wegen, ruhigen Flächen und pflegeleichter Begrünung.',
    challenge: 'Der Zugang sollte sicherer, aufgeräumter und leichter zu pflegen werden, ohne dass die Fläche ihren grünen Charakter verliert.',
    result: 'Ein geradliniger Weg ordnet den Vorgarten. Saubere Kanten und gezielt gesetzte Pflanzflächen verbinden Funktion und ein freundliches Erscheinungsbild.',
    coverVisual: 'courtyard',
    gallery: [],
    isPlaceholder: true,
    seoTitle: 'Vorgartengestaltung im Raum Aichtal | Grünform Projekt',
    seoDescription: 'Projektbeispiel für Vorgartengestaltung und Pflasterarbeiten im Raum Aichtal – klar gegliedert und pflegeleicht umgesetzt.',
  },
  {
    slug: 'terrasse-als-neuer-mittelpunkt',
    title: 'Terrasse als neuer Mittelpunkt',
    locality: 'Filderregion',
    services: ['Terrassenbau', 'Erdarbeiten', 'Rasen'],
    summary: 'Ein neuer Aufenthaltsbereich, der Haus, Garten und Rasenfläche selbstverständlich miteinander verbindet.',
    challenge: 'Die bisher wenig genutzte Fläche sollte einen stabilen, großzügigen Sitzplatz erhalten und harmonisch an den Garten anschließen.',
    result: 'Die neue Terrasse schafft eine klare Nutzungszone. Ein sauberer Übergang in die Rasenfläche lässt den Garten großzügig und ruhig wirken.',
    coverVisual: 'terrace',
    gallery: [],
    isPlaceholder: true,
    seoTitle: 'Terrassenbau in der Filderregion | Grünform Projekt',
    seoDescription: 'Projektbeispiel für Terrassenbau, Erdarbeiten und Rasen in der Filderregion – funktional geplant und sauber verbunden.',
  },
  {
    slug: 'garten-neu-geordnet',
    title: 'Garten neu geordnet',
    locality: 'Region Stuttgart',
    services: ['Gartenbau', 'Zaunbau', 'Rollrasen'],
    summary: 'Mehr Struktur, Privatsphäre und nutzbare Grünfläche für einen Garten, der zum Alltag seiner Bewohner passt.',
    challenge: 'Unklare Teilflächen und fehlender Sichtschutz ließen den Garten kleiner und unruhiger wirken als nötig.',
    result: 'Eine klare Zonierung, ein ruhiger Sichtschutz und eine zusammenhängende Rasenfläche geben dem Außenbereich neue Großzügigkeit.',
    coverVisual: 'garden',
    gallery: [],
    isPlaceholder: true,
    seoTitle: 'Gartenumgestaltung in der Region Stuttgart | Grünform',
    seoDescription: 'Projektbeispiel für Gartenbau, Sichtschutz und Rollrasen in der Region Stuttgart – neu geordnet und alltagstauglich gestaltet.',
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
