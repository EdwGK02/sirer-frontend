import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TipoUsuarioList } from './tipo-usuario-list';

describe('TipoUsuarioList', () => {
  let component: TipoUsuarioList;
  let fixture: ComponentFixture<TipoUsuarioList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TipoUsuarioList],
    }).compileComponents();

    fixture = TestBed.createComponent(TipoUsuarioList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
