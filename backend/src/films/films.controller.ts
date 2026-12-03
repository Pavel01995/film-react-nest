import { Controller, Get, Param } from '@nestjs/common';
import { FilmsService } from './films.service';
import { FilmListDto, FilmDto, FilmScheduleDto } from './dto/films.dto';

@Controller('films')
export class FilmsController {
  constructor(private readonly filmsService: FilmsService) {}
  @Get()
  findAll(): Promise<FilmListDto<FilmDto>> {
    return this.filmsService.findAll();
  }

  @Get(':id/schedule')
  findSchedule(@Param('id') id: string): Promise<FilmListDto<FilmScheduleDto>> {
    return this.filmsService.findSchedule(id);
  }
}
