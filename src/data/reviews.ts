export interface Review {
  reviewer: string;
  profileUrl: string;
  textDe: string;
  textEn: string;
  images: string[];
}

export const reviews: Review[] = [
  {
    reviewer: 'Muhammad Alshahed',
    profileUrl: 'https://www.google.com/maps/contrib/115979106423560074152/reviews?hl=de',
    textDe: 'Albrim und sein Bruder haben mein Garten in März komplett neu gemacht: neue Erde, Rasen, Platten und dazu auch Elektrokabel unter die Garten gezogen für Zaunstrom. Sie haben ein tolles job gemacht. Albrim ist sehr nett und professionell. Er hat viele gute Ideen und macht sein Job mit Geduld und einfach richtig. Alles war perfect und preismässig war et super Fair. Immer zu empfehlen',
    textEn: 'Albrim and his brother completely redid my garden in March: new soil, lawn and paving, as well as laying electrical cable beneath the garden for the electric fence. They did a great job. Albrim is very friendly and professional. He has many good ideas, works patiently and simply does the job properly. Everything was perfect and the price was very fair. Always recommended.',
    images: [
      '/images/reviews/unnamed.webp',
      '/images/reviews/unnamed2.webp',
      '/images/reviews/unnamed3.webp',
    ],
  },
  {
    reviewer: 'Vino_Pasta85',
    profileUrl: 'https://www.google.com/maps/contrib/113294409611308451785/reviews?hl=de',
    textDe: 'Tip Top Gärtner. Wir sind mehr als zufrieden mit der Arbeit! Der Einbau unserer 20 Meter langen Doppelstabmatten wurde absolut präzise, sauber und professionell ausgeführt. Man merkt sofort die hohe Fachkompetenz und die sorgfältige Arbeitsweise. Alles wurde zuverlässig, ordentlich erledigt. Das Ergebnis ist einfach perfekt. Wir können den Gärtner uneingeschränkt weiterempfehlen und bedanken uns für die hervorragende Arbeit!',
    textEn: 'A first-rate gardener. We are more than satisfied with the work. Our 20-metre double-wire mesh fence was installed with absolute precision, cleanliness and professionalism. The high level of expertise and careful workmanship are immediately apparent. Everything was completed reliably and tidily. The result is simply perfect. We recommend the gardener without reservation and thank him for the excellent work.',
    images: ['/images/reviews/vino_pasta.webp'],
  },
];
