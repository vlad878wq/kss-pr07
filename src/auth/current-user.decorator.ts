import { createParamDecorator, type ExecutionContext } from '@nestjs/common';
import type { AuthRequest } from '../common/http/auth-request.js';
import type { User } from '../users/user.model.js';

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): User =>
    ctx.switchToHttp().getRequest<AuthRequest>().user as User,
);
