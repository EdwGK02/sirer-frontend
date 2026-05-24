import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservaCreate } from './reserva-create';

describe('ReservaCreate', () => {
  let component: ReservaCreate;
  let fixture: ComponentFixture<ReservaCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservaCreate],
    }).compileComponents();

    fixture = TestBed.createComponent(ReservaCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
