import bcrypt from 'bcrypt';
const rounds = Number(process.env.BCRYPT_SALT_ROUNDS || 10);

export const hashPassword = (plain: string) => bcrypt.hash(plain, rounds);
export const comparePassword = (plain: string, hash: string) => bcrypt.compare(plain, hash);
