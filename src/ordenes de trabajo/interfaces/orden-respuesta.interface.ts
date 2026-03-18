export interface OrdenRespuesta {
  id: string;
  descripcion: string;
  notasTecnico: string;
  creadoEn: Date;
  actualizadoEn: Date;

  estado: {
    id: number;
    nombre: string;
    orden: number;
  };
  vehiculo: {
    id: string;
    placa: string;
    anio: number;
    cliente: {
      id: string;
      nombre: string;
    };
    marca: {
      id: number;
      nombre: string;
    };
    modelo: {
      id: number;
      nombre: string;
    };
  };
}