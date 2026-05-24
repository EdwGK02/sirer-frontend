import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TipoUsuarioEdit } from './tipo-usuario-edit';

describe('TipoUsuarioEdit', () => {
  let component: TipoUsuarioEdit;
  let fixture: ComponentFixture<TipoUsuarioEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TipoUsuarioEdit],
    }).compileComponents();

    fixture = TestBed.createComponent(TipoUsuarioEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
