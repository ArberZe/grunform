import type { Project } from './projects';
import { media } from './media';

export const projectsEn: Project[] = [
  {
    slug: 'structured-front-garden',
    title: 'Driveway and Front Lawn, Cleanly Connected',
    locality: 'Regional customer project',
    services: ['Paving', 'Turf', 'Garden design'],
    summary: 'A generous paved area with a precisely connected lawn for an orderly, low-maintenance front garden.',
    challenge: 'The paving, entrance and green area needed to work together functionally and meet the property edges cleanly.',
    result: 'An even paving pattern creates a durable driveway. The new lawn adds a calm green contrast and connects the driveway with the front garden.',
    coverImage: media.driveway,
    gallery: [media.garagePaving, media.pavingDetail],
    isPlaceholder: false,
    seoTitle: 'Paving & Turf | Grünform Project',
    seoDescription: 'Authentic Grünform project featuring driveway paving and a new lawn in the Aichtal and Stuttgart region.',
  },
  {
    slug: 'patio-new-centrepiece',
    title: 'Garden Path with Turf and Stepping Stones',
    locality: 'Regional customer project',
    services: ['Turf', 'Stepping stones', 'Decorative gravel'],
    summary: 'Fresh green turf and a clearly defined path using large-format slabs and dark decorative gravel.',
    challenge: 'The narrow garden area needed a durable walking route and an even green surface with clean transitions.',
    result: 'Turf, stepping stones and decorative gravel organise the area clearly, creating an easy-to-use path and a calm overall appearance.',
    coverImage: media.finishedTurf,
    gallery: [media.turfPath, media.raisedBed, media.freshTurf, media.pavingDetail],
    isPlaceholder: false,
    seoTitle: 'Turf & Garden Path | Grünform Project',
    seoDescription: 'Authentic Grünform project with turf, stepping stones and decorative gravel creating a clearly designed garden path.',
  },
  {
    slug: 'reorganised-garden',
    title: 'Precisely Installed Double-Wire Fence',
    locality: 'Regional customer project',
    services: ['Fencing', 'Double-wire panels', 'Garden boundary'],
    summary: 'An anthracite metal fence carefully adapted to the property, planting and existing paths.',
    challenge: 'The garden boundary needed a durable enclosure without unnecessarily restricting existing planting or adjoining areas.',
    result: 'Straight fence runs, stable posts and carefully completed corners create a clear, robust property boundary.',
    coverImage: media.fenceGarden,
    gallery: [media.fenceBoundary, media.fenceLine, media.fencePost, media.fencePlanting, media.fenceCorner, media.fenceWork],
    isPlaceholder: false,
    seoTitle: 'Double-Wire Garden Fence | Grünform Project',
    seoDescription: 'Authentic Grünform fencing project with anthracite double-wire panels and carefully aligned posts.',
  },
];

export const getProjectEn = (slug: string) => projectsEn.find((project) => project.slug === slug);
