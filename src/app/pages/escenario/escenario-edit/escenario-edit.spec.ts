import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EscenarioEdit } from './escenario-edit';

describe('EscenarioEdit', () => {
  let component: EscenarioEdit;
  let fixture: ComponentFixture<EscenarioEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EscenarioEdit],
    }).compileComponents();

    fixture = TestBed.createComponent(EscenarioEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
