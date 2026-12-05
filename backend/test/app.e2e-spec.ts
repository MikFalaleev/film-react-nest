import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import * as request from 'supertest';
import { FilmDto } from '../src/films/dto/films.dto';
import { FilmsController } from '../src/films/films.controller';
import { FilmsService } from '../src/films/films.service';
import { FilmsRepository } from '../src/repository/films.repository';

describe('Film catalog (e2e)', () => {
  let app: INestApplication;

  const film: FilmDto = {
    id: '0e33c7f6-27a7-4aa0-8e61-65d7e5effecf',
    title: 'Архитекторы общества',
    rating: 2.9,
    director: 'Итан Райт',
    tags: ['Документальный'],
    about: 'Фильм о влиянии технологий на общество.',
    description: 'Документальный фильм об искусственном интеллекте.',
    image: '/bg1s.jpg',
    cover: '/bg1c.jpg',
  };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [FilmsController],
      providers: [
        FilmsService,
        {
          provide: FilmsRepository,
          useValue: { findAll: async () => [film] },
        },
      ],
    }).compile();

    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api/afisha');
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('returns the film catalog as JSON', async () => {
    await request(app.getHttpServer())
      .get('/api/afisha/films')
      .expect(200)
      .expect('Content-Type', /json/)
      .expect({ total: 1, items: [film] });
  });
});
