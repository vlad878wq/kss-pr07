import { Catch, HttpException, Logger, type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Response } from 'express';
import type { AuthRequest } from './auth-request.js';

const titles: Record<number, string> = {
  400: 'Некоректний запит', 401: 'Неавторизовано', 403: 'Доступ заборонено',
  404: 'Не знайдено', 409: 'Конфлікт стану', 422: 'Дані не пройшли перевірку',
  429: 'Забагато запитів', 500: 'Внутрішня помилка сервера', 503: 'Сервіс недоступний',
};
const neutralDetail = 'Сталася непередбачена помилка. Повідомте ідентифікатор запиту адміністратору.';

@Catch()
export class ProblemDetailsFilter implements ExceptionFilter {
  private readonly logger = new Logger(ProblemDetailsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const http = host.switchToHttp();
    const req = http.getRequest<AuthRequest>();
    const res = http.getResponse<Response>();
    const requestId = req.requestId ?? randomUUID();
    res.setHeader('X-Request-Id', requestId);
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    let detail = neutralDetail;
    const extensions: Record<string, unknown> = {};
    if (exception instanceof HttpException && status < 500) {
      const body = exception.getResponse();
      if (typeof body === 'string') detail = body;
      else {
        const fields = body as Record<string, unknown>;
        const message = fields.message;
        detail = Array.isArray(message)
          ? message.filter((v): v is string => typeof v === 'string').join('; ')
          : typeof message === 'string' ? message : (titles[status] ?? 'Помилка запиту');
        for (const [key, value] of Object.entries(fields)) {
          if (!['message', 'statusCode', 'error', 'type', 'title', 'status', 'detail', 'instance', 'requestId'].includes(key)) {
            extensions[key] = value;
          }
        }
      }
    }
    const log = `${req.method} ${req.originalUrl} → ${status} [${requestId}]`;
    if (status >= 500) this.logger.error(log, exception instanceof Error ? exception.stack : undefined);
    else this.logger.warn(log);
    if (status === 401) res.setHeader('WWW-Authenticate', 'Bearer realm="helpdesk"');
    res.status(status).type('application/problem+json').json({
      ...extensions,
      type: 'about:blank',
      title: titles[status] ?? 'Помилка HTTP',
      status, detail, instance: req.originalUrl, requestId,
    });
  }
}
