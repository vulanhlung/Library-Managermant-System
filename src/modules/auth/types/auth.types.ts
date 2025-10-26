export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  role?: 'admin' | 'librarian' | 'readers';
};

export type JwtUser = {
  sub: number;
  email?: string;
  role: 'admin' | 'librarian' | 'readers';
  jti?: string;
};

export type ForgotPasswordPayload = { email: string };

export type ResetPasswordOtpPayload = {
  email: string;
  otp: string;
  newPassword: string;
};
