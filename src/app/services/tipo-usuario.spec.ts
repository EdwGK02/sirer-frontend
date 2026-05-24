import { TestBed } from '@angular/core/testing';

import { TipoUsuario } from './tipo-usuario';

describe('TipoUsuario', () => {
  let service: TipoUsuario;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TipoUsuario);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
