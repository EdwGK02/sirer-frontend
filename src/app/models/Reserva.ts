export interface Reserva {
  idReserva: number;
  fecha: string;
  idUsuario: number;     // 🔥 CORREGIDO
  idEscenario: number;   // 🔥 CORREGIDO
  horaInicio: string;
  horaFin: string;
  estado: string;

  // opcional (para mostrar nombre del escenario)
  escenario?: any;
}