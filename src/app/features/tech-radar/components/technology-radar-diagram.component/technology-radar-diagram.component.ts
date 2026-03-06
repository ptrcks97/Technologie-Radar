import {Component, Input} from '@angular/core';
import {RadarQuadrant} from '../../models/radar-quadrant';
import {TechnologyModel} from '../../models/technology.model';
import {RadarRing} from '../../models/radar-ring';
import {RADAR_GEOMETRY, RADAR_QUADRANTS, RADAR_RINGS, RING_EDGES} from '../../../../config/radar.config';
import {NgClass} from '@angular/common';
import {TechnologyState} from '../../models/technology-state';

@Component({
  selector: 'app-technology-radar-diagram',
  imports: [
    NgClass
  ],
  templateUrl: './technology-radar-diagram.component.html',
  styleUrl: './technology-radar-diagram.component.css',
})
export class TechnologyRadarDiagramComponent {
  labelPad = 50
  labelOffset=14

  labelAnchor(x: number){
    return x < this.geometry.center ? 'end' : 'start'
  }

  labelX(x:number){
    return x < this.geometry.center ? x - this.labelOffset:x+this.labelOffset
  }
  labelY(y:number){
    return y-4
  }

  @Input({ required: true }) items: TechnologyModel[] = [];
  readonly geometry = RADAR_GEOMETRY;
  readonly rings = RADAR_RINGS;
  readonly quadrants = RADAR_QUADRANTS;
  readonly ringEdges = RING_EDGES;

  ringEdgeRadius(edge: number): number {
    return edge * this.geometry.maxRadius;
  }

  ringMidRadius(edge: number): number {
    const rOuter = this.ringEdgeRadius(this.ringEdges[edge+1])
    const rInner = this.ringEdgeRadius(this.ringEdges[edge])
    return (rInner + rOuter) / 2
  }

  // Index-Lookups (key -> index)
  private readonly ringIndexByKey = new Map<RadarRing, number>(this.rings.map((r, i) => [r.key, i] as const));
  private readonly quadrantIndexByKey = new Map<RadarQuadrant, number>(this.quadrants.map((q, i) => [q.key, i] as const));

  private clamp01(v: number): number {
    return Math.max(0, Math.min(1, v));
  }

  private degToRad(deg: number): number {
    return (deg * Math.PI) / 180;
  }

  private quadrantAngleRange(quadrantIndex: number): { start: number; end: number } {
    switch (quadrantIndex) {
      case 0: return { start: this.degToRad(270), end: this.degToRad(360) };
      case 1: return { start: this.degToRad(0),   end: this.degToRad(90) };
      case 2: return { start: this.degToRad(90),  end: this.degToRad(180) };
      case 3: return { start: this.degToRad(180), end: this.degToRad(270) };
      default: return { start: 0, end: Math.PI / 2 };
    }
  }

  itemPosition(item: TechnologyModel): { x: number; y: number } {
    const ringIndex = this.ringIndexByKey.get(item.ring) ?? 0;
    const quadrantIndex = this.quadrantIndexByKey.get(item.quadrant) ?? 0;

    const inner = this.ringEdges[ringIndex] ?? 0;
    const outer = this.ringEdges[ringIndex + 1] ?? this.ringEdges[this.ringEdges.length - 1];

    // WICHTIG: item.radius muss eine number 0..1 sein (du verwendest radius, nicht radiusPos)
    const radius01 = inner + this.clamp01(item.radius) * (outer - inner);
    const r = radius01 * this.geometry.maxRadius;

    const { start, end } = this.quadrantAngleRange(quadrantIndex);
    const theta = start + this.clamp01(item.angle) * (end - start);

    return {
      x: this.geometry.center + r * Math.cos(theta),
      y: this.geometry.center + r * Math.sin(theta),
    };
  }

  protected readonly TechnologyState = TechnologyState;
}
