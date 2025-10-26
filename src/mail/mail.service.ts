// src/mail/mail.service.ts
import { sendMail } from '@/utils/mailer';
import type { SentMessageInfo } from 'nodemailer';

/** Escape rất nhẹ để tránh chèn HTML bậy trong tên */
function escapeHtml(text = ''): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Gửi OTP đặt lại mật khẩu */
export async function sendPasswordOtpMail(opts: {
  to: string;
  name: string;
  otp: string; // 6 digits
}): Promise<SentMessageInfo> {
  const subject = 'Mã OTP đặt lại mật khẩu (hết hạn sau 10 phút)';
  const html = `
    <p>Xin chào ${escapeHtml(opts.name)},</p>
    <p>Mã OTP để đặt lại mật khẩu của bạn là:</p>
    <p style="font-size:20px;font-weight:bold;letter-spacing:2px">${opts.otp}</p>
    <p>Mã có hiệu lực trong <b>10 phút</b>.</p>
    <p>Nếu bạn không yêu cầu, hãy bỏ qua email này.</p>
  `;
  return await sendMail({ to: opts.to, subject, html });
}

/** (Tuỳ chọn) Gửi link đặt lại mật khẩu */
export async function sendResetLinkMail(opts: {
  to: string;
  name: string;
  url: string;
}): Promise<SentMessageInfo> {
  const subject = 'Đặt lại mật khẩu của bạn';
  const html = `
    <p>Xin chào ${escapeHtml(opts.name)},</p>
    <p>Nhấn vào liên kết sau để đặt lại mật khẩu (hết hạn sau 15 phút):</p>
    <p><a href="${opts.url}" target="_blank">${opts.url}</a></p>
    <p>Nếu bạn không yêu cầu, hãy bỏ qua email này.</p>
  `;
  return await sendMail({ to: opts.to, subject, html });
}
