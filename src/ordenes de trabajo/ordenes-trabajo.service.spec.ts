import { Test, TestingModule } from '@nestjs/testing';
import { OrdenesTrabajoService } from './ordenes-trabajo.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { OrdenesTrabajo } from './entities/ordenes-trabajo-vehiculos.entity';
import { OrdenesTrabajoEstados } from './entities/ordenes-trabajo-estados.entity';
import { BadRequestException } from '@nestjs/common';
import { VehiculosService } from 'src/vehiculos/vehiculos.service';

describe('OrdenesTrabajoService', () => {
  let servicio: OrdenesTrabajoService;

  const mockOrdenRepositorio = {
    findOne: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    update: jest.fn(),
    softDelete: jest.fn(),
    findAndCount: jest.fn(),
  };

  const mockEstadoRepositorio = {
    findOne: jest.fn(),
  };

  const mockVehiculosService = {
    buscarEntidadVehiculo: jest.fn(),
  };

  beforeEach(async () => {
    const modulo: TestingModule = await Test.createTestingModule({
      providers: [
        OrdenesTrabajoService,
        {
          provide: getRepositoryToken(OrdenesTrabajo),
          useValue: mockOrdenRepositorio,
        },
        {
          provide: getRepositoryToken(OrdenesTrabajoEstados),
          useValue: mockEstadoRepositorio,
        },
        {
          provide: VehiculosService,
          useValue: mockVehiculosService,
        },
      ],
    }).compile();

    servicio = modulo.get<OrdenesTrabajoService>(OrdenesTrabajoService);
  });

  it('debe estar definido', () => {
    expect(servicio).toBeDefined();
  });

  it('debe lanzar error si la transición de estado es inválida', async () => {
  
    mockOrdenRepositorio.findOne.mockResolvedValue({
        id: '2669be47-2b2a-42d6-8c8e-84e13dde7ec1',
        descripcion: 'Cambio de aceite',
        estado: { id: 1, nombre: 'RECEIVED', orden: 1 },
        vehiculo: {
          id: '7fc12b2d-cae5-4217-9b20-c33ec5353b4c',
          placa: 'ABC123',
          anio: 2020,
          cliente: { id: 'uuid-cliente', nombre: 'Juan' },
          marca: { id: 1, nombre: 'Toyota' },
          modelo: { id: 1, nombre: 'Corolla' },
        },
      });


    mockEstadoRepositorio.findOne.mockResolvedValue({
      id: 1,
      nombre: 'RECEIVED',
      orden: 1,
    });

    await expect(
      servicio.cambiarEstado('2669be47-2b2a-42d6-8c8e-84e13dde7ec1', 1)
    )
      .rejects
      .toThrow(BadRequestException);
  });



  it('debe cambiar estado correctamente si la transición es válida', async () => {
    mockOrdenRepositorio.findOne.mockResolvedValue({
      id: '2669be47-2b2a-42d6-8c8e-84e13dde7ec1',
      descripcion: 'Cambio de aceite',
      estado: { id: 1, nombre: 'RECEIVED', orden: 1 },
      vehiculo: {
        id: '7fc12b2d-cae5-4217-9b20-c33ec5353b4c',
        placa: 'ABC123',
        anio: 2020,
        cliente: { id: 'uuid-cliente', nombre: 'Juan' },
        marca: { id: 1, nombre: 'Toyota' },
        modelo: { id: 1, nombre: 'Corolla' },
      },
    });
  
   
    mockEstadoRepositorio.findOne.mockResolvedValue({
      id: 2,
      nombre: 'RECEIVED',
      orden: 2,
    });
  
    mockOrdenRepositorio.save.mockResolvedValue({});
  
    await expect(
      servicio.cambiarEstado('2669be47-2b2a-42d6-8c8e-84e13dde7ec1', 2)
    ).resolves.not.toThrow();
  });
});