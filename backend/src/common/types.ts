export enum UserRole {
  SUPER_ADMIN = 'Super Admin',
  ADMIN = 'Admin',
  MANAGER = 'Manager',
  FRONT_OFFICE = 'Front Office User',
  RECEPTIONIST = 'Receptionist',
  ACCOUNTANT = 'Accountant',
  AUDITOR = 'Auditor',
}

export interface JwtPayload {
  sub: string;
  username: string;
  role: UserRole;
  hotelId: string;
}

export interface AuthResponse {
  accessToken: string;
  user: {
    id: string;
    fullName: string;
    username: string;
    email: string;
    role: UserRole;
    mpin?: string;
  };
}
