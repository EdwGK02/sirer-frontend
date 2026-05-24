export interface Pago {
  idPago: number;
  monto: number;
  fechaPago: string;
  metodoPago: string;
  estado: string;
  idReserva: number;
}