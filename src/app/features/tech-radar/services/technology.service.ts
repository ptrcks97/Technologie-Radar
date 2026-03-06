import {HttpClient} from '@angular/common/http';
import {TechnologyModel} from '../models/technology.model';
import {map, Observable} from 'rxjs';
import {TechnologyState} from '../models/technology-state';
import {Injectable} from '@angular/core';
import {TechnologyEditResult, TechnologyEditRingResult} from '../models/technology-edit';
import {UserRole} from '../../user-management/models/user-role';

@Injectable({
  providedIn: 'root',
})
export class TechnologyService {
  private readonly url = '/api/technology';
  constructor(private readonly http: HttpClient) {

  }

  addTechnology(technology: TechnologyModel):Observable<TechnologyModel>{
    return this.http.post<TechnologyModel>(`${this.url}`, technology)
  }

  getAll(): Observable<TechnologyModel[]>{
    return this.http
      .get<(TechnologyModel & {_id?: string})[]>(this.url)
      .pipe(
        map(items => items.map(t=>({
          ...t,
          id:t._id
        }))
      )
    );
  }

  getById(id: string): Observable<TechnologyModel> {
    return this.http.get<TechnologyModel>(`${this.url}/${id}`)
  }

  updateTechnology(update:TechnologyEditResult): Observable<TechnologyModel> {
    return this.http.patch<TechnologyModel>(`${this.url}/${update.id}`, {
      name:update.name,
      quadrant: update.quadrant,
      descriptionTechnology: update.descriptionTechnology
    })
  }

  updateTechnologyRing(update:TechnologyEditRingResult): Observable<TechnologyModel> {
    return this.http.patch<TechnologyModel>(`${this.url}/${update.id}/ring`, {
      ring: update.ring,
      description: update.description
    })
  }

  publishTechnology(id:string, technology:TechnologyModel):Observable<TechnologyModel>{
    return this.http.patch<TechnologyModel>(`${this.url}/${id}`,{
      name: technology.name,
      quadrant: technology.quadrant,
      ring: technology.ring,
      descriptionTechnology: technology.descriptionTechnology,
      description: technology.description,
      state: technology.state ?? TechnologyState.PUBLISHED,
      angle: technology.angle,
      radius: technology.radius,
    })
  }

  deleteTechnology(id:string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`)
  }

  filterDraftsForRole(items : TechnologyModel[], userRole: UserRole) {
    console.log(userRole);
    console.log(UserRole.CTO);
    if(userRole === UserRole.CTO) return items;
    return items.filter(t=> t.state !== TechnologyState.DRAFT)
  }
}
