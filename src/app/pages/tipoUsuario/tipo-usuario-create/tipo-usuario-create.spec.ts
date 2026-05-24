import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TipoUsuarioCreate } from './tipo-usuario-create';

describe('TipoUsuarioCreate', () => {
  let component: TipoUsuarioCreate;
  let fixture: ComponentFixture<TipoUsuarioCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TipoUsuarioCreate],
    }).compileComponents();

    fixture = TestBed.createComponent(TipoUsuarioCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
