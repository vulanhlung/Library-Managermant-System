import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { validateDto } from '@/utils/validateDto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordOtpDto } from './dto/reset-password-otp.dto';
import { JwtUser } from './types/auth.types'; // nếu có định nghĩa

const authService = new AuthService();

export const login = async (req: Request, res: Response) => {
  try {
    const dto = await validateDto(LoginDto, req.body);
    const result = await authService.login(dto);
    return res.status(200).json({ success: true, ...result });
  } catch (err: unknown) {
    const status = (err as { status?: number }).status ?? 401;
    const message = err instanceof Error ? err.message : 'Đăng nhập thất bại';
    return res.status(status).json({ success: false, message });
  }
};

export const register = async (req: Request, res: Response) => {
  try {
    const dto = await validateDto(RegisterDto, req.body);
    const user = await authService.register(dto);
    return res.status(200).json({ success: true, data: user });
  } catch (err: unknown) {
    const status = (err as { status?: number }).status ?? 400;
    const message = err instanceof Error ? err.message : 'Đăng ký thất bại';
    return res.status(status).json({ success: false, message });
  }
};

export const profile = async (req: Request, res: Response) => {
  try {
    const user = (req as Request & { user: JwtUser }).user;
    const me = await authService.getProfile(user);
    if (!me) {
      return res.status(404).json({ success: false, message: 'User không tồn tại' });
    }
    return res.json({ success: true, data: me });
  } catch (err: unknown) {
    const status = (err as { status?: number }).status ?? 400;
    const message = err instanceof Error ? err.message : 'Lỗi lấy profile';
    return res.status(status).json({ success: false, message });
  }
};

export const logout = (req: Request, res: Response) => {
  try {
    const header = req.headers.authorization || '';
    if (!header.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Authorization header không hợp lệ' });
    }
    const token = header.slice(7).trim();
    authService.logout(token);

    return res.json({ success: true, message: 'Đã đăng xuất' });
  } catch (err: unknown) {
    const status = (err as { status?: number }).status ?? 400;
    const message = err instanceof Error ? err.message : 'Lỗi đăng xuất';
    return res.status(status).json({ success: false, message });
  }
};

export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const dto = await validateDto(ForgotPasswordDto, req.body);
    const result = await authService.requestPasswordOtp(dto.email);
    return res.status(200).json(result);
  } catch (err: unknown) {
    const status = (err as { status?: number }).status ?? 400;
    const message = err instanceof Error ? err.message : 'Gửi OTP thất bại';
    return res.status(status).json({ success: false, message });
  }
};

export const resetPassword = async (req: Request, res: Response) => {
  try {
    const dto = await validateDto(ResetPasswordOtpDto, req.body);
    if (dto.newPassword !== dto.confirmPassword) {
      return res.status(400).json({ success: false, message: 'Mật khẩu xác nhận không khớp' });
    }

    const result = await authService.resetPasswordWithOtp({
      email: dto.email,
      otp: dto.otp,
      newPassword: dto.newPassword,
    });

    return res.status(200).json(result);
  } catch (err: unknown) {
    const status = (err as { status?: number }).status ?? 400;
    const message = err instanceof Error ? err.message : 'Đặt lại mật khẩu thất bại';
    return res.status(status).json({ success: false, message });
  }
};
