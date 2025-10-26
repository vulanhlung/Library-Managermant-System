import { Response } from 'express';

/**
 * Hàm xử lý lỗi chung cho toàn bộ controller
 * Giúp tránh lặp try-catch và đảm bảo định dạng JSON thống nhất
 */
export function handleError(res: Response, error: any) {
  console.error('❌ [Error Handler]', error);

  // Nếu là lỗi có message cụ thể
  const message =
    error?.message || error?.response?.message || 'Đã xảy ra lỗi trong quá trình xử lý.';

  // Nếu có statusCode (ví dụ error.status = 400, 404,...)
  const status = error?.status || error?.statusCode || 400;

  return res.status(status).json({
    success: false,
    message,
  });
}
