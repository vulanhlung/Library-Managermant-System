import { IsEmail, IsNotEmpty, MinLength, IsIn, IsOptional } from 'class-validator';

export class RegisterDto {
  @IsEmail() email!: string;
  @MinLength(6) password!: string;
  @IsNotEmpty() name!: string;

  // giữ nguyên enum hiện tại
  @IsOptional()
  @IsIn(['admin', 'librarian', 'readers'])
  role?: 'admin' | 'librarian' | 'readers';
}
