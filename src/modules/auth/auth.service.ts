import bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import jwt, { Secret, SignOptions } from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { AppDataSource } from '../../../ormconfig';
import { User } from '@/modules/users/entities/User';
import { jwtConfig } from '@/config/jwt';
import { cacheManager } from '@/utils/cache';
import { LoginPayload, RegisterPayload, JwtUser } from '@/modules/auth/types/auth.types';
import { ForgotPasswordPayload } from '@/modules/auth/types/auth.types';
import { UserRole } from '@/modules/users/enums/user.enum';
// thêm import
import { sendPasswordOtpMail } from '@/mail/mail.service';

export class AuthService {
  private readonly userRepo = AppDataSource.getRepository(User);

  async register({ name, email, password, role }: RegisterPayload) {
    const normEmail = email.trim().toLowerCase();
    if (await this.userRepo.findOne({ where: { email: normEmail } })) {
      throw new Error('Email đã tồn tại');
    }
    if (await this.userRepo.findOne({ where: { name } })) {
      throw new Error('Tên đăng nhập đã tồn tại');
    }

    const hashed = await bcrypt.hash(password, Number(process.env.BCRYPT_SALT_ROUNDS || 10));
    const saved = await this.userRepo.save(
      this.userRepo.create({
        name,
        email: normEmail,
        password: hashed,
        role: role ?? 'readers',
      }),
    );
    return { id: saved.id, name: saved.name, email: saved.email, role: saved.role };
  }

  async login({ email, password }: LoginPayload) {
    const normEmail = email.trim().toLowerCase();
    const user = await this.userRepo.findOne({ where: { email: normEmail } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new Error('Sai email hoặc mật khẩu');
    }

    const payload = { sub: user.id, jti: uuidv4(), role: user.role };
    const accessToken = jwt.sign(
      payload as object,
      jwtConfig.secret as Secret,
      {
        expiresIn: jwtConfig.expiresIn,
      } as SignOptions,
    );

    return {
      access_token: accessToken,
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
    };
  }

  async getProfile(jwtUser: JwtUser) {
    return this.userRepo.findOne({ where: { id: jwtUser.sub } });
  }

  logout(token: string) {
    const decoded = jwt.verify(token, jwtConfig.secret as Secret) as jwt.JwtPayload;
    const jti = decoded.jti;
    const exp = decoded.exp;
    if (!jti || !exp) throw new Error('Token không hợp lệ');

    const ttl = exp - Math.floor(Date.now() / 1000);
    if (ttl > 0) cacheManager.set(jti, 'revoked', ttl);
    return { success: true };
  }

  async forgotPassword({ email }: ForgotPasswordPayload) {
    const normEmail = email.trim().toLowerCase();
    const user = await this.userRepo.findOne({ where: { email: normEmail } });

    const token = crypto.randomUUID();
    const ttl = 15 * 60;
    if (user) cacheManager.set(`pwdreset:${token}`, String(user.id), ttl);

    const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password?token=${token}`;
    return {
      message: 'Nếu email hợp lệ, đường dẫn đặt lại đã được gửi.',
      ...(process.env.NODE_ENV !== 'production' ? { token, reset_url: resetUrl } : {}),
    };
  }

  async requestPasswordOtp(email: string) {
    const normEmail = email.trim().toLowerCase();
    const user = await this.userRepo.findOne({ where: { email: normEmail } });

    if (user) {
      const otp = String(crypto.randomInt(0, 1_000_000)).padStart(6, '0');
      const ttl = 10 * 60;

      const hashedOtp = await bcrypt.hash(otp, Number(process.env.BCRYPT_SALT_ROUNDS || 10));
      cacheManager.set(`pwdotp:${normEmail}`, hashedOtp, ttl);

      // ✅ gọi mail service
      await sendPasswordOtpMail({ to: normEmail, name: user.name, otp });
    }

    return { success: true, message: 'Nếu email hợp lệ, mã OTP đã được gửi.' };
  }

  /**
   * Đặt lại mật khẩu bằng OTP
   */
  async resetPasswordWithOtp(params: { email: string; otp: string; newPassword: string }) {
    const normEmail = params.email.trim().toLowerCase();

    const hashedOtp = cacheManager.get(`pwdotp:${normEmail}`);
    if (!hashedOtp) throw new Error('OTP không hợp lệ hoặc đã hết hạn');

    const ok = await bcrypt.compare(params.otp, hashedOtp as string);
    if (!ok) throw new Error('OTP không đúng');

    const user = await this.userRepo.findOne({ where: { email: normEmail } });
    if (!user) throw new Error('User không tồn tại');

    const hashed = await bcrypt.hash(
      params.newPassword,
      Number(process.env.BCRYPT_SALT_ROUNDS || 10),
    );
    user.password = hashed;
    await this.userRepo.save(user);

    cacheManager.del(`pwdotp:${normEmail}`);

    return { success: true, message: 'Đặt lại mật khẩu thành công' };
  }
}
