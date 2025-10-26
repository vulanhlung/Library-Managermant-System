import { IsInt, IsOptional, IsString, Min, MaxLength, IsIn } from 'class-validator';
import { BookStatus } from '../enums/book-status.enum';

export class UpdateBookDto {
  @IsOptional()
  @IsString()
  @MaxLength(255)
  title?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  publishedYear?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  totalCopies?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  availableCopies?: number;

  @IsOptional()
  @IsIn([BookStatus.AVAILABLE, BookStatus.UNAVAILABLE])
  status?: BookStatus;

  @IsOptional()
  @IsInt()
  authorId?: number;

  @IsOptional()
  @IsInt()
  categoryId?: number;

  @IsOptional()
  @IsInt()
  publisherId?: number;
}
