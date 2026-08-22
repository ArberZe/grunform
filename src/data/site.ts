export interface SiteSettings {
  businessName: string;
  domain: string;
  phoneDisplay: string;
  phoneE164: string;
  email: string;
  postalCode: string;
  city: string;
  yearsExperience: number;
  serviceAreas: string[];
  googleMapsUrl: string;
  whatsappMessage: string;
  whatsappUrl: string;
  whatsappMessageEn: string;
  whatsappUrlEn: string;
  socialLinks: string[];
  legal: {
    ready: boolean;
    providerName: string;
    streetAddress: string;
    legalForm: string;
    register: string;
    vatId: string;
  };
}

const whatsappMessage =
  'Hallo Grünform, ich möchte ein unverbindliches Angebot für ein Gartenprojekt anfragen. Der Einsatzort ist:';
const whatsappMessageEn =
  'Hello Grünform, I would like to request a no-obligation quote for a garden project. The project location is:';

export const site: SiteSettings = {
  businessName: 'Grünform',
  domain: 'https://gruenform-gartenbau.de',
  phoneDisplay: '0155 60991003',
  phoneE164: '+4915560991003',
  email: 'kontakt.gartenservice@gmail.com',
  postalCode: '72631',
  city: 'Aichtal',
  yearsExperience: 8,
  serviceAreas: [
    'Aichtal',
    'Filderstadt',
    'Leinfelden-Echterdingen',
    'Ostfildern',
    'Neuhausen auf den Fildern',
    'Esslingen',
    'Waldenbuch',
    'Stuttgart',
  ],
  googleMapsUrl:
    'https://www.google.com/maps/place/Gr%C3%BCnform/@48.6395091,8.8604143,10z/data=!3m1!4b1!4m6!3m5!1s0x4799eb3a9596b183:0xa0d06e8a8477143!8m2!3d48.6395276!4d9.1907378!16s%2Fg%2F11z9hk0237',
  whatsappMessage,
  whatsappUrl: `https://wa.me/4915560991003?text=${encodeURIComponent(whatsappMessage)}`,
  whatsappMessageEn,
  whatsappUrlEn: `https://wa.me/4915560991003?text=${encodeURIComponent(whatsappMessageEn)}`,
  socialLinks: [],
  legal: {
    ready: false,
    providerName: '',
    streetAddress: '',
    legalForm: '',
    register: '',
    vatId: '',
  },
};

export const isSiteLive =
  import.meta.env.PUBLIC_SITE_STATUS === 'live' && site.legal.ready;
