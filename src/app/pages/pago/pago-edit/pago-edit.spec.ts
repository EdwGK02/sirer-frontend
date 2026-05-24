import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagoEdit } from './pago-edit';

describe('PagoEdit', () => {
  let component: PagoEdit;
  let fixture: ComponentFixture<PagoEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PagoEdit],
    }).compileComponents();

    fixture = TestBed.createComponent(PagoEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
