export interface VehiculoRespuesta {
    id: string;
    placa: string;
    anio: number;
    creadoEn: Date;
    actualizadoEn: Date;
    cliente: {
      id: string;
      nombre: string;
      email: string;
      telefono: string;
    };
    marca: {
      id: number;
      nombre: string;
    };
    modelo: {
      id: number;
      nombre: string;
    };
  }