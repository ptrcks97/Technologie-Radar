import {RadarQuadrant} from '../features/tech-radar/models/radar-quadrant';
import {RadarRing} from '../features/tech-radar/models/radar-ring';

export const RADAR_RINGS = [
  {key: RadarRing.ADOPT, label: 'Adopt'},
  {key: RadarRing.TRIAL, label: 'Trial'},
  {key: RadarRing.ASSESS, label: 'Assess'},
  {key: RadarRing.HOLD, label: 'Hold'},
];

export const RADAR_QUADRANTS = [
  {key: RadarQuadrant.TECHNIQUES, label: 'Techniques'},
  {key: RadarQuadrant.TOOLS, label: 'Tools'},
  {key: RadarQuadrant.PLATFORMS, label: 'Platforms'},
  {key: RadarQuadrant.LANGUAGES, label: 'Languages'},
];

export const RADAR_GEOMETRY = {
  viewBoxSize: 1000,
  center: 500,
  maxRadius: 450,
} as const;

export const RING_EDGES: ReadonlyArray<number> = [0, 0.25, 0.5, 0.75, 1] as const;
