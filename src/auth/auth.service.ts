import { Injectable, UnauthorizedException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Role, User } from '../users/user.model.js';
import { UsersService } from '../users/users.service.js';

const EXPIRES_IN = 3600;
// Навчальні облікові записи. Не використовувати ці паролі у продуктивному середовищі.
const passwords: Record<Role, string> = {
  student: 'student123',
  teacher: 'teacher123',
  admin: 'admin123',
};

@Injectable()
export class AuthService {
  private readonly sessions = new Map<string, { userId: number; expiresAt: number }>();

  constructor(private readonly users: UsersService) {}

  login(email: string, password: string) {
    const user = this.users.findAll().find((u) => u.email === email);
    if (!user || passwords[user.role] !== password) {
      throw new UnauthorizedException('Невірний email або пароль');
    }
    const now = Date.now();
    for (const [token, session] of this.sessions) {
      if (session.expiresAt <= now) this.sessions.delete(token);
    }
    const accessToken = randomUUID();
    this.sessions.set(accessToken, { userId: user.id, expiresAt: now + EXPIRES_IN * 1000 });
    return { accessToken, tokenType: 'Bearer', expiresIn: EXPIRES_IN };
  }

  verify(token: string): User | undefined {
    const session = this.sessions.get(token);
    if (!session) return undefined;
    if (session.expiresAt <= Date.now()) {
      this.sessions.delete(token);
      return undefined;
    }
    return this.users.find(session.userId);
  }
}
