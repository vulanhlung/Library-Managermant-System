import { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload as LibJwtPayload, Secret } from 'jsonwebtoken';
import { jwtConfig } from '@/config/jwt';
import { cacheManager } from '@/utils/cache';
import { UserRole } from '@/modules/users/enums/user.enum';

type AuthPayload = LibJwtPayload & {
  sub: number;
  role: string;
  jti: string;
};

export const jwtAuthMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Unauthorized: Missing token' });
  }
  const token = header.slice(7).trim();

  try {
    const decoded = jwt.verify(token, jwtConfig.secret as Secret) as AuthPayload;
    if (!decoded?.sub || !decoded?.jti || !decoded?.role) {
      return res
        .status(401)
        .json({ success: false, message: 'Unauthorized: Invalid token payload' });
    }
    const isRevoked = await cacheManager.get(decoded.jti);
    if (isRevoked) {
      return res.status(401).json({ success: false, message: 'Unauthorized: Token revoked' });
    }
    req.user = {
      sub: decoded.sub,
      role: decoded.role as UserRole,
      jti: decoded.jti,
    };
    return next();
  } catch {
    return res
      .status(401)
      .json({ success: false, message: 'Unauthorized: Invalid or expired token' });
  }
};
