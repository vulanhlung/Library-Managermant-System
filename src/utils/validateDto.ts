import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

class ValidationError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

export async function validateDto<T>(Dto: new () => T, data: unknown): Promise<T> {
  const dto = plainToInstance(Dto, data);
  const errors = await validate(dto as object);
  if (errors.length) {
    const messages = errors.flatMap((e) => Object.values(e.constraints ?? {}));
    throw new ValidationError(messages.join('; '), 400);
  }
  return dto;
}
