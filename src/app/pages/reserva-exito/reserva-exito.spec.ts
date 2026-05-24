import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservaExito } from './reserva-exito';

describe('ReservaExito', () => {
  let component: ReservaExito;
  let fixture: ComponentFixture<ReservaExito>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservaExito],
    }).compileComponents();

    fixture = TestBed.createComponent(ReservaExito);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
