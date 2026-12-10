import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FicheMembre } from './fiche-membre';

describe('FicheMembre', () => {
  let component: FicheMembre;
  let fixture: ComponentFixture<FicheMembre>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FicheMembre],
    }).compileComponents();

    fixture = TestBed.createComponent(FicheMembre);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
