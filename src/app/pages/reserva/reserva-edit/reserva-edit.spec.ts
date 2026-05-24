import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservaEdit } from './reserva-edit';

describe('ReservaEdit', () => {
  let component: ReservaEdit;
  let fixture: ComponentFixture<ReservaEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservaEdit],
    }).compileComponents();

    fixture = TestBed.createComponent(ReservaEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
