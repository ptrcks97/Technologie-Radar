import {TestBed} from '@angular/core/testing';
import {HttpClient} from '@angular/common/http';
import {of} from 'rxjs';
import {TechnologyService} from './technology.service';
import {TechnologyModel} from '../models/technology.model';
import {TechnologyEditResult} from '../models/technology-edit';
import {RadarQuadrant} from '../models/radar-quadrant';

describe('TechnologyService', () => {
  let service: TechnologyService;

  const getSpy = vi.fn()
  const postSpy = vi.fn()
  const putSpy = vi.fn()
  const patchSpy = vi.fn()
  const deleteSpy = vi.fn()


  beforeEach(() => {
    getSpy.mockReset()
    postSpy.mockReset()
    putSpy.mockReset()
    patchSpy.mockReset()
    deleteSpy.mockReset()

    TestBed.configureTestingModule({
      providers: [
        TechnologyService,
        {
          provide: HttpClient,
          useValue: {
            get: getSpy,
            post: postSpy,
            put: putSpy,
            patch: patchSpy,
            delete: deleteSpy,
          }
        }
      ]
    });
    service = TestBed.inject(TechnologyService);
  });

  it('should return technologies from API (getAll)', async () => {
    const expectedResponse: TechnologyModel[] = [
      {name: 'tech1'} as TechnologyModel,
      {name: 'tech2'}as TechnologyModel,
    ]
    getSpy.mockReturnValue(of(expectedResponse));
    service.getAll().subscribe(result=>{
      expect(result).toEqual(expectedResponse);
    })
  })


  it('should add technology', async () => {
    const payload:TechnologyModel = {name: 'tech1'} as TechnologyModel;
    const expectedResponse: TechnologyModel = payload
    postSpy.mockReturnValue(of(expectedResponse));
    service.addTechnology(payload).subscribe(result=>{
      expect(result).toEqual(expectedResponse);
    })
  })


  it('should update technology', async () => {
    const expectedResponse: TechnologyModel = {name: 'tech2'} as TechnologyModel;
    const update: TechnologyEditResult={
      id:"12345",
      name: "Technology",
      quadrant: RadarQuadrant.TECHNIQUES,
      descriptionTechnology: "Technology",
    } as TechnologyEditResult

    patchSpy.mockReturnValue(of(expectedResponse));
    service.updateTechnology(update).subscribe(result=>{
      expect(result).toEqual(expectedResponse);
    })
  })

  it('should delete the Technology', async () => {
    const id = '12345'
    deleteSpy.mockReturnValue(of(id));
    service.deleteTechnology(id).subscribe(result=>{
      expect(result).toBe(id)
    })
  })

});
