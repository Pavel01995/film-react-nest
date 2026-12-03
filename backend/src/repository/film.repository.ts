import { Injectable } from '@nestjs/common';
import { Film, Schedule } from './film.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class FilmRepository {
  constructor(
    @InjectModel(Film.name) private readonly filmModel: Model<Film>,
  ) {}
  async findAll(): Promise<Film[]> {
    return this.filmModel.find().exec();
  }
  async findScheduleByFilmId(id: string): Promise<Schedule[] | null> {
    const film = await this.filmModel.findOne({ id }).exec();
    return film?.schedule || null;
  }
  async orderFilmSchedule(
    filmId: string,
    scheduleId: string,
    seats: string[],
  ): Promise<boolean> {
    const film = await this.filmModel.findOne({ id: filmId }).exec();
    const session = film?.schedule?.find((s) => s.id === scheduleId);

    if (!session) {
      return false;
    }

    const takenSet = new Set(session.taken);
    const seatsTaken = seats.some((seat) => takenSet.has(seat));
    const hasDublicate = new Set(seats).size !== seats.length;
    if (seatsTaken || hasDublicate) {
      return false;
    }
    session.taken.push(...seats);
    film.markModified('schedule');
    await film.save();
    return true;
  }
}
