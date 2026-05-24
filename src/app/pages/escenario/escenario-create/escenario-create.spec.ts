import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EscenarioCreate } from './escenario-create';

describe('EscenarioCreate', () => {
  let component: EscenarioCreate;
  let fixture: ComponentFixture<EscenarioCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EscenarioCreate],
    }).compileComponents();

    fixture = TestBed.createComponent(EscenarioCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
