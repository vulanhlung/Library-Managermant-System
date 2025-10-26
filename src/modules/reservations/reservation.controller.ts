// src/modules/reservations/reservation.controller.ts
import { Request, Response } from 'express';
import { ReservationService } from './reservation.service';
import { handleError } from '@/utils/http';
import { validateDto } from '@/utils/validateDto';
import { SearchReservation } from './dto/search-reservation.dto';

const service = new ReservationService();

export class ReservationController {

  /**
   * [GET] /api/reservations
   * => Admin xem danh sách đặt chỗ (có tìm kiếm / lọc)
   */
  async getAllReservations(req: Request, res: Response) {
    try {
      const dto = await validateDto(SearchReservation, req.query);
      const result = await service.getAll(dto);
      return res.json({ success: true, ...result });
    } catch (error) {
      return handleError(res, error);
    }
  }

  /**
   * [POST] /api/reservations/:bookId
   * => Người dùng đặt chỗ sách
   */
  async create(req: Request, res: Response) {
    try {
      const bookId = Number(req.params.bookId);
      const userId = req.user!.sub;
      const note = req.body?.note || null;
      const result = await service.create(bookId, userId, note);
      return res.status(201).json({ success: true, data: result });
    } catch (error) {
      return handleError(res, error);
    }
  }

  /**
   * [GET] /api/reservations/me
   * => Lấy danh sách đặt chỗ của user
   */
  async getMyReservations(req: Request, res: Response) {
    try {
      const userId = req.user!.sub;
      const data = await service.getUserReservations(userId);
      return res.json({ success: true, data });
    } catch (error) {
      return handleError(res, error);
    }
  }

  /**
   * [PATCH] /api/reservations/:id/cancel
   * => Hủy đặt chỗ của user
   */
  async cancel(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const userId = req.user!.sub;
      const result = await service.cancel(id, userId);
      return res.json({ success: true, data: result });
    } catch (error) {
      return handleError(res, error);
    }
  }

  /**
   * [PATCH] /api/reservations/:id/approve
   * => Duyệt đặt chỗ (admin/librarian)
   */
  async approve(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const result = await service.approve(id);
      return res.json({ success: true, data: result });
    } catch (error) {
      return handleError(res, error);
    }
  }
}
