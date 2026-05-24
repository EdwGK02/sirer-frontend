import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EscenarioList } from './escenario-list';

describe('EscenarioList', () => {
  let component: EscenarioList;
  let fixture: ComponentFixture<EscenarioList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EscenarioList],
    }).compileComponents();

    fixture = TestBed.createComponent(EscenarioList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
