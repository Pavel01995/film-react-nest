  import { Controller, Post, Body } from '@nestjs/common';
  import { OrderService } from './order.service';
  import { OrderDto, OrderResultDto } from './dto/order.dto';
  import { FilmListDto } from '../films/dto/films.dto';

  @Controller('order')
  export class OrderController {
    constructor(private readonly orderService: OrderService) {}
    @Post()
    async createOrder(
      @Body() orderDto: OrderDto,
    ): Promise<FilmListDto<OrderResultDto>> {
      return this.orderService.createOrder(orderDto);
    }
  }
                  