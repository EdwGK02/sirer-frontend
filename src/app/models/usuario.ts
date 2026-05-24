export interface Usuario {
  idUsuario: number;
  nombre: string;
  documento: string;
  telefono: string;
  correo: string;
  contrasena: string;
  rol?: string;
  estado: string;
  tipoUsuarioId: number;
}