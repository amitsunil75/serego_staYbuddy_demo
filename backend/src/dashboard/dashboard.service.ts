import { Injectable } from '@nestjs/common';

@Injectable()
export class DashboardService {
  getDashboard() {
    return {
      hotel: {
        name: 'Grand Staybuddy Hotel & Suites',
        address: '42 Marina Boulevard, Downtown District',
        city: 'Mumbai',
        state: 'Maharashtra',
        country: 'India',
        phone: '+91 22 4567 8900',
        email: 'admin@grandstaybuddy.com',
        gstNumber: '27AABCU9603R1ZM',
      },
      subscription: {
        status: 'Active',
        plan: 'Enterprise Pro',
        startDate: '2025-01-15',
        endDate: '2026-06-15',
        remainingDays: 13,
      },
      stats: {
        registeredSystems: 4,
        connectedDevices: 12,
        activeUsers: 28,
        lastBackupStatus: 'Success',
        systemHealth: 'Healthy',
      },
    };
  }
}
