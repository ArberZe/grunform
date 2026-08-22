import type { Service } from './services';

export interface MediaAsset {
  src: string;
  width: number;
  height: number;
  altDe: string;
  altEn: string;
}

const work = (name: string) => `/images/work/${name}`;

export const media = {
  earthworks: { src: work('earthworks-ground-preparation'), width: 788, height: 1400, altDe: 'Bagger bei der Vorbereitung einer Gartenfläche', altEn: 'Excavator preparing the ground for a garden project' },
  gardenCare: { src: work('garden-care-hedge-clearing'), width: 788, height: 1400, altDe: 'Zurückgeschnittene Gartenfläche mit Heckenschere während der Pflegearbeiten', altEn: 'Cleared garden area with hedge trimmer during maintenance work' },
  fenceCorner: { src: work('fence-corner-installation'), width: 1050, height: 1400, altDe: 'Detail eines montierten Doppelstabmattenzauns an einer Gartenecke', altEn: 'Detail of a double-wire mesh fence installed around a garden corner' },
  fenceGarden: { src: work('double-wire-fence-garden'), width: 1400, height: 1050, altDe: 'Fertig montierter anthrazitfarbener Doppelstabmattenzaun im Garten', altEn: 'Completed anthracite double-wire mesh fence in a garden' },
  fenceWork: { src: work('fence-installation-worksite'), width: 1400, height: 788, altDe: 'Zaunmontage in einem privaten Garten', altEn: 'Fence installation underway in a private garden' },
  fencePlanting: { src: work('garden-fence-planting'), width: 788, height: 1400, altDe: 'Doppelstabmattenzaun entlang einer bepflanzten Gartenfläche', altEn: 'Double-wire mesh fence beside a planted garden area' },
  fenceLine: { src: work('double-wire-fence-line'), width: 788, height: 1400, altDe: 'Gerader Verlauf eines neu gesetzten Gartenzauns', altEn: 'Straight run of a newly installed garden fence' },
  fencePost: { src: work('fence-post-detail'), width: 788, height: 1400, altDe: 'Sauber ausgerichteter Zaunpfosten mit Doppelstabmatte', altEn: 'Precisely aligned fence post and double-wire panel' },
  fenceBoundary: { src: work('garden-boundary-fence'), width: 1400, height: 788, altDe: 'Neu eingefasste Gartengrenze mit anthrazitfarbenem Metallzaun', altEn: 'Garden boundary enclosed with a new anthracite metal fence' },
  turfPath: { src: work('roll-turf-garden-path'), width: 1052, height: 1400, altDe: 'Neu verlegter Rollrasen neben einem Weg aus Trittplatten und Zierkies', altEn: 'New turf beside a stepping-stone and decorative gravel path' },
  raisedBed: { src: work('raised-bed-mulch-lawn'), width: 1052, height: 1400, altDe: 'Gartenbereich mit Rollrasen, Trittplatten und eingefasster Mulchfläche', altEn: 'Garden area with turf, stepping stones and an edged mulch bed' },
  freshTurf: { src: work('fresh-roll-turf'), width: 1050, height: 1400, altDe: 'Frisch verlegte Rollrasenbahnen in einem Privatgarten', altEn: 'Freshly laid turf strips in a private garden' },
  driveway: { src: work('paved-driveway-front-lawn'), width: 1400, height: 1050, altDe: 'Gepflasterte Einfahrt mit sauber angeschlossener neuer Rasenfläche', altEn: 'Paved driveway with a neatly connected new lawn' },
  pavingDetail: { src: work('garden-paving-turf-detail'), width: 1400, height: 1050, altDe: 'Großformatige Gartenplatten mit Zierkies und Rollrasen', altEn: 'Large-format garden paving with decorative gravel and turf' },
  finishedTurf: { src: work('finished-turf-stepping-stones'), width: 1050, height: 1400, altDe: 'Fertiger Gartenweg mit Rollrasen, Trittplatten und Zierkies', altEn: 'Completed garden path with turf, stepping stones and decorative gravel' },
  garagePaving: { src: work('garage-driveway-paving'), width: 788, height: 1400, altDe: 'Pflasterarbeiten vor einer Garage während der Ausführung', altEn: 'Driveway paving in progress in front of a garage' },
} satisfies Record<string, MediaAsset>;

export const serviceMedia: Record<Service['visual'], { cover: MediaAsset; gallery: MediaAsset[] }> = {
  garden: { cover: media.finishedTurf, gallery: [media.raisedBed, media.pavingDetail, media.freshTurf] },
  stone: { cover: media.driveway, gallery: [media.garagePaving, media.pavingDetail] },
  terrace: { cover: media.pavingDetail, gallery: [media.finishedTurf, media.raisedBed] },
  fence: { cover: media.fenceGarden, gallery: [media.fenceBoundary, media.fencePost, media.fencePlanting, media.fenceCorner] },
  lawn: { cover: media.finishedTurf, gallery: [media.turfPath, media.freshTurf, media.driveway] },
  earth: { cover: media.earthworks, gallery: [] },
  care: { cover: media.gardenCare, gallery: [] },
};

