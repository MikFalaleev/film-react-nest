import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { FilmsController } from './films/films.controller';
import { FilmsService } from './films/films.service';
import { OrderDto } from './order/dto/order.dto';
import { OrderController } from './order/order.controller';
import { OrderService } from './order/order.service';

describe('Afisha controllers', () => {
  let moduleRef: TestingModule;
  let filmsController: FilmsController;
  let orderController: OrderController;

  const filmsService = {
    getFilms: jest.fn(),
    getSchedule: jest.fn(),
  };

  const orderService = {
    createOrder: jest.fn(),
  };

  const filmId = '0e33c7f6-27a7-4aa0-8e61-65d7e5effecf';
  const sessionId = 'f2e429b0-685d-41f8-a8cd-1d8cb63b99ce';

  beforeEach(async () => {
    jest.resetAllMocks();

    moduleRef = await Test.createTestingModule({
      controllers: [FilmsController, OrderController],
      providers: [
        { provide: FilmsService, useValue: filmsService },
        { provide: OrderService, useValue: orderService },
      ],
    }).compile();

    filmsController = moduleRef.get(FilmsController);
    orderController = moduleRef.get(OrderController);
  });

  afterEach(async () => {
    await moduleRef.close();
  });

  it('returns the film catalog from the service', async () => {
    const catalog = {
      total: 1,
      items: [{ id: filmId, title: 'Архитекторы общества' }],
    };
    filmsService.getFilms.mockResolvedValue(catalog);

    await expect(filmsController.getFilms()).resolves.toEqual(catalog);
    expect(filmsService.getFilms).toHaveBeenCalledTimes(1);
  });

  it('passes the film ID to the service and returns its schedule', async () => {
    const schedule = {
      total: 1,
      items: [{ id: sessionId, taken: [] }],
    };
    filmsService.getSchedule.mockResolvedValue(schedule);

    await expect(filmsController.getSchedule(filmId)).resolves.toEqual(
      schedule,
    );
    expect(filmsService.getSchedule).toHaveBeenCalledWith(filmId);
  });

  it('propagates the service error when a film is missing', async () => {
    const error = new NotFoundException('Фильм не найден');
    filmsService.getSchedule.mockRejectedValue(error);

    await expect(filmsController.getSchedule(filmId)).rejects.toBe(error);
  });

  it('passes the order to the service and returns the booked ticket', async () => {
    const ticket = { film: filmId, session: sessionId, row: 1, seat: 2 };
    const order: OrderDto = {
      email: 'test@example.com',
      phone: '+79990000000',
      tickets: [ticket],
    };
    const response = {
      total: 1,
      items: [
        {
          ...ticket,
          id: 'booking-1',
          daytime: '2024-06-28T10:00:53+03:00',
          price: 350,
        },
      ],
    };
    orderService.createOrder.mockResolvedValue(response);

    await expect(orderController.createOrder(order)).resolves.toEqual(response);
    expect(orderService.createOrder).toHaveBeenCalledWith(order);
  });
});
