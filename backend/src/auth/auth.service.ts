import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthResponse, JwtPayload, UserRole } from '../common/types';

const DEMO_USERS = [
  {
    id: 'usr-1',
    fullName: 'Priya Sharma',
    username: 'priya.sharma',
    email: 'priya@grandstaybuddy.com',
    password: 'admin123',
    mpin: '4821',
    role: UserRole.SUPER_ADMIN,
    hotelId: 'hotel-1',
  },
  {
    id: 'usr-2',
    fullName: 'Rajesh Patel',
    username: 'rajesh.patel',
    email: 'rajesh@grandstaybuddy.com',
    password: 'manager123',
    mpin: '7392',
    role: UserRole.MANAGER,
    hotelId: 'hotel-1',
  },
];

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  validateUser(username: string, password: string) {
    return DEMO_USERS.find(
      (u) => u.username === username && u.password === password,
    );
  }

  validateMpin(username: string, mpin: string) {
    return DEMO_USERS.find((u) => u.username === username && u.mpin === mpin);
  }

  login(user: (typeof DEMO_USERS)[0]): AuthResponse {
    const payload: JwtPayload = {
      sub: user.id,
      username: user.username,
      role: user.role,
      hotelId: user.hotelId,
    };

    return {
      accessToken: this.jwtService.sign(payload),
      user: {
        id: user.id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    };
  }

  mpinLogin(username: string, mpin: string): AuthResponse | null {
    const user = this.validateMpin(username, mpin);
    if (!user) return null;
    return this.login(user);
  }
}
