export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  intro: string;
  body: string[];
  benefits: string[];
  process: string[];
  faqs: ServiceFaq[];
  visual: 'garden' | 'stone' | 'terrace' | 'fence' | 'lawn' | 'earth' | 'care';
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
}

export const services: Service[] = [
  {
    slug: 'gartenbau-gartengestaltung',
    title: 'Gartenbau & Gartengestaltung',
    shortTitle: 'Gartengestaltung',
    eyebrow: 'Von der Idee zur grünen Fläche',
    summary: 'Neue Gärten und durchdachte Umgestaltungen, passend zu Grundstück, Alltag und Budget.',
    intro: 'Ein Garten soll nicht nur gut aussehen. Er soll zu Ihrem Alltag passen, pflegbar bleiben und dauerhaft Freude machen.',
    body: [
      'Wir entwickeln gemeinsam mit Ihnen eine klare Lösung für Ihre Außenfläche und setzen sie Schritt für Schritt um. Dabei verbinden wir Pflanzflächen, Rasen, Wege, Terrassen und Einfassungen zu einem stimmigen Gesamtbild.',
      'Auch Teilbereiche lassen sich gezielt verbessern. So entsteht aus einer ungenutzten Ecke ein Sitzplatz, aus einer unruhigen Fläche ein klar gegliederter Garten oder aus einem in die Jahre gekommenen Bestand ein neuer Lieblingsort.',
    ],
    benefits: ['Persönliche Abstimmung vor Ort', 'Klare, alltagstaugliche Gestaltung', 'Saubere Umsetzung aus einer Hand'],
    process: ['Vor-Ort-Termin und Wünsche klären', 'Lösung und Umfang abstimmen', 'Flächen vorbereiten und Garten umsetzen', 'Gemeinsame Abnahme'],
    faqs: [
      { question: 'Übernehmen Sie auch kleinere Umgestaltungen?', answer: 'Ja. Auch einzelne Gartenbereiche, Vorgärten oder funktionale Verbesserungen können separat umgesetzt werden.' },
      { question: 'Kann bestehende Bepflanzung erhalten bleiben?', answer: 'Wenn Pflanzen und Standort passen, beziehen wir den Bestand gern in die neue Gestaltung ein.' },
      { question: 'In welchen Orten arbeiten Sie?', answer: 'Unser Einsatzgebiet reicht von Aichtal und Filderstadt über die Filderregion bis in den Raum Stuttgart.' },
    ],
    visual: 'garden',
    imageAlt: 'Neu gestalteter Garten mit klar gegliederten Grün- und Aufenthaltsflächen',
    seoTitle: 'Gartenbau & Gartengestaltung in Aichtal | Grünform',
    seoDescription: 'Gartenbau und Gartengestaltung in Aichtal, Filderstadt und Stuttgart: persönliche Planung, saubere Umsetzung und Außenflächen mit Struktur.',
  },
  {
    slug: 'pflaster-wegearbeiten',
    title: 'Pflaster- & Wegearbeiten',
    shortTitle: 'Pflasterarbeiten',
    eyebrow: 'Stabil gebaut. Sauber gestaltet.',
    summary: 'Wege, Einfahrten und Flächen mit einem belastbaren Aufbau und einem ruhigen Fugenbild.',
    intro: 'Gute Pflasterflächen verbinden Gestaltung mit einem tragfähigen Unterbau, funktionierender Entwässerung und sauber gesetzten Anschlüssen.',
    body: [
      'Wir erstellen Wege, Sitzflächen, Einfahrten und Übergänge passend zur Nutzung und zum Charakter des Grundstücks. Material, Verlegemuster und Einfassung werden so gewählt, dass die Fläche dauerhaft funktioniert.',
      'Vorhandene Flächen können je nach Zustand aufgenommen, korrigiert oder neu aufgebaut werden. Besonderes Augenmerk gilt Gefälle, Kanten und den Übergängen zu Haus, Rasen und Beeten.',
    ],
    benefits: ['Tragfähiger, fachgerechter Aufbau', 'Saubere Übergänge und Einfassungen', 'Materialwahl passend zu Haus und Garten'],
    process: ['Fläche und Belastung prüfen', 'Material und Verlegemuster wählen', 'Untergrund und Entwässerung vorbereiten', 'Pflastern, verfugen und sauber übergeben'],
    faqs: [
      { question: 'Pflastern Sie auch Einfahrten?', answer: 'Ja. Der Aufbau wird dabei an die höhere Belastung durch Fahrzeuge angepasst.' },
      { question: 'Können abgesackte Flächen repariert werden?', answer: 'Nach einer Prüfung vor Ort kann entschieden werden, ob eine Teilreparatur sinnvoll ist oder der Aufbau erneuert werden sollte.' },
      { question: 'Welche Steine sind möglich?', answer: 'Die konkrete Auswahl richtet sich nach Nutzung, Bestand, gewünschter Optik und Budget.' },
    ],
    visual: 'stone',
    imageAlt: 'Präzise verlegte Pflasterfläche mit sauberer Randeinfassung',
    seoTitle: 'Pflasterarbeiten in Aichtal & Filderstadt | Grünform',
    seoDescription: 'Pflaster- und Wegearbeiten rund um Aichtal, Filderstadt und Stuttgart. Für Wege, Einfahrten und Außenflächen mit stabilem Aufbau.',
  },
  {
    slug: 'terrassenbau',
    title: 'Terrassenbau',
    shortTitle: 'Terrassenbau',
    eyebrow: 'Mehr Raum für draußen',
    summary: 'Terrassen als langlebige Verbindung zwischen Haus und Garten – funktional, ruhig und einladend.',
    intro: 'Eine gute Terrasse berücksichtigt Nutzung, Sonneneinfall, Anschlusshöhen, Entwässerung und den Übergang in den Garten.',
    body: [
      'Wir bereiten den Untergrund sorgfältig vor und setzen Terrassenflächen so um, dass sie sich selbstverständlich in das Grundstück einfügen. Format, Farbe und Verlegerichtung werden auf Haus und Garten abgestimmt.',
      'Ob neuer Sitzplatz oder Erneuerung einer bestehenden Fläche: Im Mittelpunkt stehen eine klare Ausführung und Details, die auch nach Jahren noch überzeugen.',
    ],
    benefits: ['Durchdachte Lage und Größe', 'Saubere Anschlüsse an Haus und Garten', 'Dauerhafter, funktionaler Unterbau'],
    process: ['Situation und Nutzung besprechen', 'Material und Details festlegen', 'Unterbau und Anschlüsse herstellen', 'Belag verlegen und Fläche übergeben'],
    faqs: [
      { question: 'Bauen Sie auch kleinere Sitzplätze?', answer: 'Ja. Auch kompakte Terrassen oder zusätzliche Sitzbereiche können umgesetzt werden.' },
      { question: 'Kann eine alte Terrasse erneuert werden?', answer: 'Ja. Vor Ort prüfen wir, welche Teile entfernt oder weiterverwendet werden können.' },
      { question: 'Wie wird Regenwasser berücksichtigt?', answer: 'Gefälle, Anschlüsse und die örtliche Situation werden bei der Ausführung eingeplant.' },
    ],
    visual: 'terrace',
    imageAlt: 'Moderne Terrasse als Verbindung zwischen Wohnhaus und Garten',
    seoTitle: 'Terrassenbau in Aichtal & Region Stuttgart | Grünform',
    seoDescription: 'Terrassenbau in Aichtal, Filderstadt und Stuttgart: durchdachte Außenplätze mit sauberem Aufbau und passenden Übergängen.',
  },
  {
    slug: 'zaunbau-sichtschutz',
    title: 'Zaunbau & Sichtschutz',
    shortTitle: 'Zaun & Sichtschutz',
    eyebrow: 'Grenzen, die zum Garten passen',
    summary: 'Stabile Zäune und Sichtschutzlösungen für Privatsphäre, Sicherheit und ein stimmiges Gesamtbild.',
    intro: 'Zaun und Sichtschutz prägen den Rand eines Grundstücks. Deshalb sollen sie zuverlässig funktionieren und zugleich zur Umgebung passen.',
    body: [
      'Wir setzen geradlinige, langlebige Lösungen für Grundstücksgrenzen, Gartenbereiche und Sitzplätze um. Pfosten, Fundamente, Höhen und Übergänge werden auf die örtliche Situation abgestimmt.',
      'Auch der Austausch alter Elemente oder die Ergänzung bestehender Anlagen ist möglich. Gemeinsam wählen wir eine Lösung, die Pflegeaufwand, Wirkung und Budget berücksichtigt.',
    ],
    benefits: ['Stabile Verankerung und klare Linien', 'Lösungen passend zu Grundstück und Nutzung', 'Neubau, Austausch oder Ergänzung'],
    process: ['Verlauf und Zweck klären', 'System, Höhe und Ausführung abstimmen', 'Fundamente und Pfosten setzen', 'Elemente montieren und Details abschließen'],
    faqs: [
      { question: 'Ersetzen Sie auch bestehende Zäune?', answer: 'Ja. Der vorhandene Zaun kann je nach Auftrag demontiert und durch eine neue Lösung ersetzt werden.' },
      { question: 'Ist Sichtschutz auch für einzelne Bereiche möglich?', answer: 'Ja. Häufig reichen gezielt gesetzte Elemente aus, um einen Sitzplatz oder eine Terrasse abzuschirmen.' },
      { question: 'Welche Höhen sind möglich?', answer: 'Das hängt von System, Standort und den örtlich geltenden Vorgaben ab und wird vorab abgestimmt.' },
    ],
    visual: 'fence',
    imageAlt: 'Geradliniger Sichtschutz an einer gepflegten Gartenfläche',
    seoTitle: 'Zaunbau & Sichtschutz in Aichtal | Grünform',
    seoDescription: 'Zaunbau und Sichtschutz in Aichtal, Filderstadt und Stuttgart. Stabile, passende Lösungen für Grundstück, Terrasse und Garten.',
  },
  {
    slug: 'rasen-rollrasen',
    title: 'Rasen & Rollrasen',
    shortTitle: 'Rasen & Rollrasen',
    eyebrow: 'Sattes Grün mit gutem Start',
    summary: 'Neu angelegte Rasenflächen mit sorgfältiger Bodenvorbereitung und sauberen Kanten.',
    intro: 'Ein gleichmäßiger Rasen beginnt unter der Oberfläche. Boden, Feinplanum, Gefälle und die richtige Anwuchspflege entscheiden über das Ergebnis.',
    body: [
      'Wir bereiten die Fläche vor, gleichen Unebenheiten aus und verlegen Rollrasen mit sauberen Anschlüssen. Alternativ kann je nach Situation eine klassische Rasenansaat sinnvoll sein.',
      'Bei der Übergabe erhalten Sie klare Hinweise für Bewässerung, ersten Schnitt und die weitere Pflege, damit sich die Fläche gut entwickelt.',
    ],
    benefits: ['Sorgfältig vorbereitetes Feinplanum', 'Gleichmäßige Fläche und klare Kanten', 'Praktische Hinweise für die Anwuchspflege'],
    process: ['Boden und Fläche prüfen', 'Untergrund vorbereiten und planieren', 'Rollrasen verlegen oder Rasen ansäen', 'Bewässerung und Pflege erklären'],
    faqs: [
      { question: 'Wann kann Rollrasen betreten werden?', answer: 'Leichte Pflege ist sofort möglich. Für normale Nutzung sollte der Rasen zunächst anwachsen; die genaue Dauer hängt von Wetter und Pflege ab.' },
      { question: 'Entfernen Sie den alten Rasen?', answer: 'Falls erforderlich, kann die vorhandene Grasnarbe im Rahmen der Flächenvorbereitung entfernt werden.' },
      { question: 'Ist Rollrasen für schattige Flächen geeignet?', answer: 'Das hängt von Licht, Boden und Nutzung ab. Wir beurteilen die Fläche vor Ort und besprechen eine passende Lösung.' },
    ],
    visual: 'lawn',
    imageAlt: 'Frisch verlegte gleichmäßige Rollrasenfläche im Garten',
    seoTitle: 'Rollrasen verlegen in Aichtal & Filderstadt | Grünform',
    seoDescription: 'Rollrasen und Rasenanlage in Aichtal, Filderstadt und der Region Stuttgart – mit Bodenvorbereitung und sauberer Verlegung.',
  },
  {
    slug: 'bagger-erdarbeiten',
    title: 'Bagger- & Erdarbeiten',
    shortTitle: 'Baggerarbeiten',
    eyebrow: 'Die richtige Basis für Ihr Projekt',
    summary: 'Erdbewegung, Aushub und Geländevorbereitung für Garten- und Außenanlagen.',
    intro: 'Viele Gartenprojekte beginnen mit einem sauberen Untergrund. Gezielte Erdarbeiten schaffen die Voraussetzung für Wege, Terrassen, Rasen und neue Geländestrukturen.',
    body: [
      'Wir übernehmen passende Bagger- und Erdarbeiten im Rahmen von Gartenprojekten, bewegen Boden und bereiten Flächen für die weitere Ausführung vor.',
      'Dabei achten wir auf einen geordneten Baustellenablauf, vorhandene Zugänge und die anschließenden Arbeitsschritte. Umfang und Abtransport werden vor Beginn klar abgestimmt.',
    ],
    benefits: ['Passend zum Gesamtprojekt geplant', 'Geordnete Ausführung auf dem Grundstück', 'Klare Abstimmung von Aushub und Abtransport'],
    process: ['Zugang und Umfang prüfen', 'Ablauf und Umgang mit Material klären', 'Aushub und Geländearbeiten ausführen', 'Fläche für Folgearbeiten vorbereiten'],
    faqs: [
      { question: 'Übernehmen Sie auch den Abtransport?', answer: 'Der Umgang mit Aushub oder Gartenmaterial wird projektbezogen abgestimmt und transparent in den Umfang aufgenommen.' },
      { question: 'Sind Baggerarbeiten in engen Gärten möglich?', answer: 'Das hängt von Zufahrt und Platzverhältnissen ab. Diese werden beim Vor-Ort-Termin geprüft.' },
      { question: 'Führen Sie reine Erdarbeiten aus?', answer: 'Der Schwerpunkt liegt auf Erdarbeiten im Zusammenhang mit Garten- und Außenanlagen.' },
    ],
    visual: 'earth',
    imageAlt: 'Vorbereitete Gartenfläche nach sorgfältig ausgeführten Erdarbeiten',
    seoTitle: 'Bagger- & Erdarbeiten in Aichtal | Grünform Gartenbau',
    seoDescription: 'Baggerarbeiten, Aushub und Geländevorbereitung für Gartenprojekte in Aichtal, Filderstadt und der Region Stuttgart.',
  },
  {
    slug: 'gartenpflege-hecken-baumpflege',
    title: 'Garten-, Hecken- & Baumpflege',
    shortTitle: 'Gartenpflege',
    eyebrow: 'Damit Ihr Garten in Form bleibt',
    summary: 'Sorgfältige Pflege von Grünflächen, Hecken und Gehölzen für ein dauerhaft ordentliches Bild.',
    intro: 'Regelmäßige oder gezielte Pflege erhält Struktur, Gesundheit und Nutzbarkeit Ihres Gartens.',
    body: [
      'Wir unterstützen bei Rasen- und Gartenpflege, Heckenschnitt sowie passenden Pflegearbeiten an Gehölzen und Bäumen. Der Umfang richtet sich nach Bestand, Jahreszeit und Ihren Anforderungen.',
      'Auch einmalige Einsätze zur Wiederherstellung eines gepflegten Zustands sind möglich. Anfallendes Schnittgut und die gewünschte Entsorgung werden vorab besprochen.',
    ],
    benefits: ['Pflege passend zu Bestand und Jahreszeit', 'Sorgfältige, saubere Ausführung', 'Einmalige oder abgestimmte regelmäßige Einsätze'],
    process: ['Bestand und Pflegeziel ansehen', 'Leistungen und Termin abstimmen', 'Pflegearbeiten sauber ausführen', 'Schnittgut und Abschluss klären'],
    faqs: [
      { question: 'Bieten Sie regelmäßige Gartenpflege an?', answer: 'Regelmäßige Einsätze können abhängig von Umfang, Lage und verfügbarer Kapazität abgestimmt werden.' },
      { question: 'Wird Schnittgut mitgenommen?', answer: 'Die Entsorgung kann je nach Auftrag vereinbart und im Angebot berücksichtigt werden.' },
      { question: 'Wann dürfen Hecken geschnitten werden?', answer: 'Art und Umfang des Schnitts müssen zur Jahreszeit und zu den geltenden Schutzbestimmungen passen. Das wird beim Termin berücksichtigt.' },
    ],
    visual: 'care',
    imageAlt: 'Sauber geschnittene Hecke in einer gepflegten Gartenanlage',
    seoTitle: 'Gartenpflege & Heckenschnitt in Aichtal | Grünform',
    seoDescription: 'Gartenpflege, Heckenschnitt und Baumpflege in Aichtal, Filderstadt und Stuttgart – sorgfältig, persönlich und sauber ausgeführt.',
  },
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);
