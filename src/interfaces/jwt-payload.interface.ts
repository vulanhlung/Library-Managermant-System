import { UserRole } from '@/modules/users/enums/user.enum';

export interface JwtPayload {
  sub: number;
  role: UserRole;
  jti: string;
}
