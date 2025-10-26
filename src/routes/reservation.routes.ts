// src/modules/reservations/reservation.routes.ts
/* eslint-disable @typescript-eslint/no-misused-promises */
import { Router } from 'express';
import { ReservationController } from '@/modules/reservations/reservation.controller';
import { jwtAuthMiddleware } from '@/modules/auth/jwtAuthMiddleware';
import { authorizeRoles } from '@/middlewares/authorizeRoles';
import { UserRole } from '@/modules/users/enums/user.enum';

const router = Router();
const controller = new ReservationController();

router.get(
  '/',
  jwtAuthMiddleware,
  authorizeRoles(UserRole.ADMIN, UserRole.LIBRARIAN),
  (req, res) => controller.getAllReservations(req, res),
);
router.post('/:bookId', jwtAuthMiddleware, (req, res) => controller.create(req, res));
router.get('/me', jwtAuthMiddleware, (req, res) => controller.getMyReservations(req, res));
router.patch('/:id/cancel', jwtAuthMiddleware, (req, res) => controller.cancel(req, res));
router.patch('/:id/approve', jwtAuthMiddleware, (req, res) => controller.approve(req, res));

export default router;
