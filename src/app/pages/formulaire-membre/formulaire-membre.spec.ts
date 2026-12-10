import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormulaireMembre } from './formulaire-membre';

describe('FormulaireMembre', () => {
  let component: FormulaireMembre;
  let fixture: ComponentFixture<FormulaireMembre>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormulaireMembre],
    }).compileComponents();

    fixture = TestBed.createComponent(FormulaireMembre);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
