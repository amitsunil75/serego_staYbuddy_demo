import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ReservationsService } from './reservations.service';

@Controller('reservations')
@UseGuards(AuthGuard('jwt'))
export class ReservationsController {
  constructor(private reservationsService: ReservationsService) {}

  @Get()
  findAll() {
    return this.reservationsService.findAll();
  }

  @Get('rooms')
  getRooms() {
    return this.reservationsService.getRooms();
  }

  @Get('calendar')
  getCalendar() {
    return this.reservationsService.getCalendar();
  }
}
