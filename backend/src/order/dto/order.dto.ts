//TODO реализовать DTO для /orders
import {
  IsString,
  IsNumber,
  IsEmail,
  IsArray,
  ArrayMinSize,
  ValidateNested,
  Matches,
} from 'class-validator';
import { Type } from 'class-transformer';

export class TicketDto {
  @IsString()
  film: string;
  @IsString()
  session: string;
  @IsString()
  daytime: string;
  @IsString()
  day: string;
  @IsString()
  time: string;
  @IsNumber()
  row: number;
  @IsNumber()
  seat: number;
  @IsNumber()
  price: number;
}

export class ContactsDto {
  @IsEmail()
  email: string;
  @IsString()
  @Matches(/^\+7\d{10}$/, { message: 'Некорректный формат номера телефона' })
  phone: string;
}

export class OrderDto extends ContactsDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => TicketDto)
  tickets: TicketDto[];
}
export class OrderResultDto extends TicketDto {
  @IsString()
  id: string;
}
