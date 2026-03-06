import {RadarRing} from './radar-ring';
import {RadarQuadrant} from './radar-quadrant';
import {TechnologyState} from './technology-state';

export interface TechnologyModel {
  id?:string;
  name: string;
  ring: RadarRing;
  quadrant: RadarQuadrant;
  descriptionTechnology: string
  description: string;
  angle: number;
  radius: number;
  state: TechnologyState;
}

