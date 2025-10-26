export const jwtConfig = {
  secret: process.env.JWT_SECRET ?? 'dev_secret', // dev only
  expiresIn: (process.env.JWT_TTL ?? '1h') as string | number,
} as const;

// Optional: bảo vệ production
if (
  process.env.NODE_ENV === 'production' &&
  (!process.env.JWT_SECRET || process.env.JWT_SECRET === 'dev_secret')
) {
  throw new Error('JWT_SECRET is not set in production');
}
