import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Film } from '../films/entities/film.entity';
import { Schedule } from '../films/entities/schedule.entity';

export interface FilmsRepository {
  findAll(): Promise<Film[]>;
  findScheduleByFilmId(id: string): Promise<Schedule[] | null>;
  orderFilmSchedule(
    filmId: string,
    scheduleId: string,
    seats: string[],
  ): Promise<boolean>;
}

@Injectable()
export class FilmRepository implements FilmsRepository {
  constructor(
    @InjectRepository(Film)
    private readonly filmRepo: Repository<Film>,
    @InjectRepository(Schedule)
    private readonly scheduleRepo: Repository<Schedule>,
  ) {}

  async findAll(): Promise<Film[]> {
    return this.filmRepo.find({
      relations: { schedules: true },
    });
  }

  async findScheduleByFilmId(id: string): Promise<Schedule[] | null> {
    const film = await this.filmRepo.findOne({
      where: { id },
      relations: { schedules: true },
    });
    return film?.schedules ?? null;
  }

  async orderFilmSchedule(
    filmId: string,
    scheduleId: string,
    seats: string[],
  ): Promise<boolean> {
    const hasDuplicate = new Set(seats).size !== seats.length;
    if (seats.length === 0 || hasDuplicate) {
      return false;
    }

    const schedule = await this.scheduleRepo.findOne({
      where: { id: scheduleId, filmId },
    });
    if (!schedule) {
      return false;
    }

    const takenList = schedule.taken
      ? schedule.taken.split(',').filter(Boolean)
      : [];
    const takenSet = new Set(takenList);

    if (seats.some((seat) => takenSet.has(seat))) {
      return false;
    }

    schedule.taken = [...takenList, ...seats].join(',');
    await this.scheduleRepo.save(schedule);
    return true;
  }
}
