import { Injectable } from '@nestjs/common';

@Injectable()
export class ReservationsService {
  private rooms = [
    { id: 'rm-101', number: '101', type: 'Standard', floor: 1, rate: 4500 },
    { id: 'rm-102', number: '102', type: 'Standard', floor: 1, rate: 4500 },
    { id: 'rm-103', number: '103', type: 'Deluxe', floor: 1, rate: 6500 },
    { id: 'rm-201', number: '201', type: 'Deluxe', floor: 2, rate: 6500 },
    { id: 'rm-203', number: '203', type: 'Suite', floor: 2, rate: 12000 },
    { id: 'rm-301', number: '301', type: 'Suite', floor: 3, rate: 12000 },
    { id: 'rm-401', number: '401', type: 'Presidential', floor: 4, rate: 35000 },
  ];

  private reservations = [
    {
      id: 'res-1',
      roomId: 'rm-101',
      guestName: 'John Mitchell',
      checkIn: '2026-06-01',
      checkOut: '2026-06-04',
      status: 'Checked-In',
      adults: 2,
      children: 0,
      source: 'Walk-in',
      amount: 13500,
    },
    {
      id: 'res-2',
      roomId: 'rm-103',
      guestName: 'Sarah Chen',
      checkIn: '2026-06-02',
      checkOut: '2026-06-05',
      status: 'Confirmed',
      adults: 1,
      children: 1,
      source: 'Booking.com',
      amount: 19500,
    },
  ];

  findAll() {
    return this.reservations;
  }

  getRooms() {
    return this.rooms;
  }

  getCalendar() {
    return { rooms: this.rooms, reservations: this.reservations };
  }
}
