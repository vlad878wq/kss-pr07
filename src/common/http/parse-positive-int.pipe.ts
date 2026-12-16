import { BadRequestException, Injectable, type ArgumentMetadata, type PipeTransform } from '@nestjs/common';

@Injectable()
export class ParsePositiveIntPipe implements PipeTransform<unknown, number> {
  transform(value: unknown, metadata: ArgumentMetadata): number {
    if (typeof value === 'string' && /^\d+$/.test(value)) {
      const n = Number(value);
      if (Number.isSafeInteger(n) && n >= 1) return n;
    }
    throw new BadRequestException(`Параметр ${metadata.data ?? 'id'} має бути додатним цілим числом`);
  }
}
