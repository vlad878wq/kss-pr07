import type { Request } from 'express';
import type { User } from '../../users/user.model.js';

export interface AuthRequest extends Request {
  requestId?: string;
  user?: User;
}
