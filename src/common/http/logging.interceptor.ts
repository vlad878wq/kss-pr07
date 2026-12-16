import { Injectable, Logger, type CallHandler, type ExecutionContext, type NestInterceptor } from '@nestjs/common';
import type { Response } from 'express';
import { performance } from 'node:perf_hooks';
import { type Observable, tap } from 'rxjs';
import type { AuthRequest } from './auth-request.js';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const http = context.switchToHttp();
    const req = http.getRequest<AuthRequest>();
    const res = http.getResponse<Response>();
    const start = performance.now();
    return next.handle().pipe(tap(() => {
      const duration = (performance.now() - start).toFixed(1);
      res.setHeader('Server-Timing', `app;dur=${duration}`);
      this.logger.log(`${req.method} ${req.originalUrl} → ${res.statusCode} ${duration} ms [${context.getClass().name}.${context.getHandler().name}] [${req.requestId ?? '-'}]`);
    }));
  }
}
