import {RadarQuadrant} from './radar-quadrant';
import {RadarRing} from './radar-ring';

export type TechnologyEditResult={
  id:string,
  name: string,
  quadrant: RadarQuadrant,
  descriptionTechnology: string,
}

export type TechnologyEditRingResult={
  id:string,
  ring: RadarRing,
  description: string,
}
