import nodemailer from 'nodemailer';

let cached: nodemailer.Transporter | null = null;

function getTransporter(): nodemailer.Transporter {
  if (cached) return cached;

  const host = process.env.MAIL_HOST;
  const port = Number(process.env.MAIL_PORT || 587);
  const user = process.env.MAIL_USER;
  const pass = process.env.MAIL_PASS;

  if (!host || !user || !pass) {
    console.error('[MAILER] Missing env', {
      host,
      port,
      hasUser: !!user,
      hasPass: !!pass,
    });
    throw new Error('MAIL_* environment variables are missing');
  }

  cached = nodemailer.createTransport({
    host,
    port,
    secure: false, // 587 -> STARTTLS
    auth: { user, pass },
  });

  return cached;
}

/**
 * Xác minh cấu hình mailer hoạt động
 */
export async function verifyMail(): Promise<void> {
  const t = getTransporter();
  await t.verify();
  console.log('✅ Mailer is ready:', process.env.MAIL_HOST, process.env.MAIL_PORT);
}

/**
 * Gửi mail với thông tin cơ bản
 * Trả về thông tin kết quả gửi mail theo kiểu chuẩn nodemailer
 */
export async function sendMail(opts: {
  to: string;
  subject: string;
  html: string;
}): Promise<nodemailer.SentMessageInfo> {
  const t = getTransporter();
  const info = await t.sendMail({
    from: process.env.MAIL_FROM || 'Library <no-reply@library.local>',
    to: opts.to,
    subject: opts.subject,
    html: opts.html,
  });

  return info;
}
