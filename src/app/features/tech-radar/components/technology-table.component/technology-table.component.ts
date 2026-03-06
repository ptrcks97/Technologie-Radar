import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {TechnologyModel} from '../../models/technology.model';
import {
  TechnologyEditDialogComponent
} from '../../dialogs/technology-edit-dialog.component/technology-edit-dialog.component';
import {
  TechnologyEditRingDialogComponent
} from '../../dialogs/technology-edit-ring-dialog.component/technology-edit-ring-dialog.component';
import {RadarRing} from '../../models/radar-ring';
import {RadarQuadrant} from '../../models/radar-quadrant';
import {TechnologyEditResult, TechnologyEditRingResult} from '../../models/technology-edit';
import {MatDialog} from '@angular/material/dialog';
import {
  MatCell, MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable
} from '@angular/material/table';
import {TechnologyState} from '../../models/technology-state';
import {MatButton} from '@angular/material/button';
import {AuthService} from '../../../auth/services/auth-service';

@Component({
  selector: 'app-technology-table',
  imports: [
    MatTable,
    MatColumnDef,
    MatHeaderCell,
    MatCell,
    MatHeaderRow,
    MatRow,
    MatRowDef,
    MatHeaderRowDef,
    MatHeaderCellDef,
    MatCellDef,
    MatButton,
  ],
  templateUrl: './technology-table.component.html',
  styleUrl: './technology-table.component.css',
})
export class TechnologyTableComponent {
  constructor(private readonly dialog: MatDialog) {
  }

  private readonly quadrantOrder = [
    RadarQuadrant.TECHNIQUES,
    RadarQuadrant.PLATFORMS,
    RadarQuadrant.TOOLS,
    RadarQuadrant.LANGUAGES,
  ] as const

  private readonly ringOrder = [
    RadarRing.ASSESS,
    RadarRing.TRIAL,
    RadarRing.ADOPT,
    RadarRing.HOLD
  ] as const

  private _items: TechnologyModel[] = []
  @Input({required: true})
  set items(value: TechnologyModel[]) {
    this._items = value ?? []
    this.sortedItems = this.sortTechnologies(this._items)
  }

  get items(): TechnologyModel[] {
    return this._items;
  }

  @Output() updateRequested = new EventEmitter<TechnologyEditResult>()
  @Output() deleteRequested = new EventEmitter<TechnologyModel>()
  @Output() publishRequested = new EventEmitter<TechnologyModel>()
  @Output() updateRingRequested = new EventEmitter<TechnologyEditRingResult>()
  protected readonly auth = inject(AuthService);
  displayedColumns = ['name', 'quadrant', 'ring', 'descriptionTechnology', 'description', 'state', 'actions'];

  sortedItems: TechnologyModel[] = [];
  editTechnology(technology: TechnologyModel) {
    const ref = this.dialog.open<TechnologyEditDialogComponent, TechnologyModel, TechnologyEditResult>(
      TechnologyEditDialogComponent,
      {
        width: '520px',
        data: structuredClone(technology)
      }
    )
    ref.afterClosed().subscribe((result) => {
      if (!result) return;
      this.onEditRequested(result)
    })
  }

  editTechnologyRing(technology: TechnologyModel) {
    const ref = this.dialog.open<TechnologyEditRingDialogComponent, TechnologyModel, TechnologyEditRingResult>(
      TechnologyEditRingDialogComponent,
      {
        width: '520px',
        data: structuredClone(technology)
      }
    )
    ref.afterClosed().subscribe((result) => {
      if (!result) return;
      this.onEditRingRequested(result)
    })
  }

  deleteTechnology(technology: TechnologyModel) {
    this.deleteRequested.emit(technology)
  }

  private readonly quadrantRank = new Map<RadarQuadrant, number>(
    this.quadrantOrder.map((q, i) => [q, i])
  )

  private readonly ringRank = new Map<RadarRing, number>(
    this.ringOrder.map((r, i) => [r, i])
  )

  private sortTechnologies(items: TechnologyModel[]) {
    return [...(items ?? [])].sort((a, b) => {
      const qa = this.quadrantRank.get(a.quadrant ?? '') ?? 999
      const qb = this.quadrantRank.get(b.quadrant ?? '') ?? 999
      if (qa !== qb) return qa - qb

      const ra = this.ringRank.get(a.ring ?? '') ?? 999
      const rb = this.ringRank.get(b.ring ?? '') ?? 999
      if (ra !== rb) return ra - rb

      return (a.name ?? '').localeCompare(b.name ?? '', 'en')
    })
  }


  private onEditRequested(result: TechnologyEditResult) {
    this.updateRequested.emit(result)
  }


  private onEditRingRequested(result: TechnologyEditRingResult) {
    this.updateRingRequested.emit(result)
  }

  protected requestPublished(technology: TechnologyModel) {
    this.publishRequested.emit(technology)
  }

  protected readonly TechnologyState = TechnologyState;
}
