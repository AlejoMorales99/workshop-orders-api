import { Test, TestingModule } from '@nestjs/testing';
import { ClientesService } from './clientes.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Clientes } from './entities/clientes.entity';
import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';

describe('ClientesService', () => {
  let servicio: ClientesService;

  const mockRepositorio = {
    findOne: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    update: jest.fn(),
    softDelete: jest.fn(),
  };

  beforeEach(async () => {
    const modulo: TestingModule = await Test.createTestingModule({
      providers: [
        ClientesService,
        {
          provide: getRepositoryToken(Clientes),
          useValue: mockRepositorio,
        },
      ],
    }).compile();

    servicio = modulo.get<ClientesService>(ClientesService);
  });

  it('debe estar definido', () => {
    expect(servicio).toBeDefined();
  });

  it('debe lanzar error si el correo ya existe en algun otro cliente', async () => {
    mockRepositorio.findOne.mockResolvedValue({ id: 'uuid-123', email: 'Alejandro@gmail.com' });

    await expect(servicio.crearCliente({
      nombre: 'Juan',
      email: 'Alejandro@gmail.com',
      telefono: '3001234567',
    })).rejects.toThrow(ConflictException);
  });

  it('debe lanzar error si el id no existe al buscar', async () => {
    mockRepositorio.findOne.mockResolvedValue(null);

    await expect(servicio.buscarUnCliente('2669be47-2b2a-42d6-8c8e-84e13dde7ecb'))
      .rejects
      .toThrow(NotFoundException);
  });

  it('debe lanzar error si el id no es un UUID válido', async () => {
    await expect(servicio.buscarUnCliente('id-invalido'))
      .rejects
      .toThrow(BadRequestException);
  });
});