import { Injectable } from '@nestjs/common';
import { OrderDto, OrderResultDto } from './dto/order.dto';
import { FilmListDto } from '../films/dto/films.dto';
import { FilmRepository } from '../repository/film.repository';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';

@Injectable()
export class OrderService {
  constructor(private readonly filmRepository: FilmRepository) {}
  async createOrder(orderDto: OrderDto): Promise<FilmListDto<OrderResultDto>> {
    const filmId = orderDto.tickets[0].film;
    const scheduleId = orderDto.tickets[0].session;
    const seats = orderDto.tickets.map(
      (ticket) => `${ticket.row}:${ticket.seat}`,
    );

    const scheduleList = await this.filmRepository.findScheduleByFilmId(filmId);
    if (!scheduleList || scheduleList.length === 0) {                                  
      throw new NotFoundException('Фильм или расписание не найдены');
    }

    const session = scheduleList.find((item) => item.id === scheduleId);
    if (!session) {
      throw new NotFoundException('Сеанс не найден');
    }

    const isBooked = await this.filmRepository.orderFilmSchedule(
      filmId,
      scheduleId,
      seats,
    );
    if (!isBooked) {
      throw new BadRequestException(
        'Место уже занято или выбрано несколько одинаковых мест',
      );
    }

    return {
      total: orderDto.tickets.length,
      items: orderDto.tickets.map((ticket) => ({
        ...ticket,
        id: randomUUID(),
      })),
    };
  }
}
