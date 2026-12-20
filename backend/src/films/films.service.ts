import { Injectable } from '@nestjs/common';
import { FilmListDto, FilmDto, FilmScheduleDto } from './dto/films.dto';
import { FilmRepository } from '../repository/film.repository';

@Injectable()
export class FilmsService {
  constructor(private readonly filmRepository: FilmRepository) {}

  async findAll(): Promise<FilmListDto<FilmDto>> {
    const films = await this.filmRepository.findAll();

    const items: FilmDto[] = films.map((film) => ({
      id: film.id,
      rating: film.rating,
      director: film.director,
      tags: film.tags ? film.tags.split(',').filter(Boolean) : [],
      title: film.title,
      about: film.about,
      description: film.description,
      image: film.image,
      cover: film.cover,
    }));

    return {
      total: items.length,
      items,
    };
  }

  async findSchedule(id: string): Promise<FilmListDto<FilmScheduleDto>> {
    const schedule = (await this.filmRepository.findScheduleByFilmId(id)) ?? [];

    const items: FilmScheduleDto[] = schedule.map((item) => ({
      id: item.id,
      film: id,
      daytime: item.daytime,
      day: item.daytime.slice(0, 10),
      time: item.daytime.slice(11, 16),
      hall: String(item.hall),
      rows: item.rows,
      seats: item.seats,
      price: item.price,
      taken: item.taken ? item.taken.split(',').filter(Boolean) : [],
    }));

    return {
      total: items.length,
      items,
    };
  }
}
