// Same method as the VPD Calculator AI app: Tetens saturation vapor pressure, leaf VPD, stage zones in kPa.
export type VpdStage = 'seedling' | 'veg' | 'flower';

export const VPD_ZONES: Record<VpdStage, { label: string; lo: number; hi: number }> = {
  seedling: { label: 'Seedlings', lo: 0.4, hi: 0.8 },
  veg: { label: 'Veg', lo: 0.8, hi: 1.2 },
  flower: { label: 'Flower', lo: 1.2, hi: 1.6 },
};

/** The app assumes the leaf sits 1.8°F (1°C) below air temperature until the grower enters a leaf reading. */
const LEAF_OFFSET_C = -1;
const toC = (f: number) => ((f - 32) * 5) / 9;
const svp = (c: number) => 0.61078 * Math.exp((17.27 * c) / (c + 237.3));

export function leafVpd(airF: number, rh: number) {
  const air = toC(airF);
  return Math.max(0, svp(air + LEAF_OFFSET_C) - svp(air) * (rh / 100));
}

export type ZoneStatus = 'humid' | 'in' | 'dry';
export function zoneStatus(vpd: number, stage: VpdStage): ZoneStatus {
  const { lo, hi } = VPD_ZONES[stage];
  const v = Number(vpd.toFixed(2));
  return v < lo ? 'humid' : v > hi ? 'dry' : 'in';
}

/** Whole-number humidity range that keeps leaf VPD in zone, plus the value nearest the middle. */
export function solveHumidity(airF: number, stage: VpdStage) {
  const { lo, hi } = VPD_ZONES[stage];
  const mid = (lo + hi) / 2;
  const inZone = Array.from({ length: 101 }, (_, rh) => rh).filter((rh) => zoneStatus(leafVpd(airF, rh), stage) === 'in');
  if (!inZone.length) return null;
  const best = inZone.reduce((a, b) => (Math.abs(leafVpd(airF, b) - mid) < Math.abs(leafVpd(airF, a) - mid) ? b : a));
  return { min: inZone[0], max: inZone[inZone.length - 1], best };
}
