import { Router } from 'express';
import authRoutes from './auth.routes';
import bookRoutes from './book.routes';
import categoryRoutes from './category.routes';
import {
  getBooks as getBooksAdmin, // reuse handler hiện có (hoặc import getBooksForAdmin nếu bạn có riêng)
} from '../modules/books/book.controller';
import authorRoutes from './author.routes';
import publisherRoutes from './publisher.routes';
import reservationRoutes from './reservation.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/books', bookRoutes);
// ánh xạ admin endpoint chính xác: /api/admin/books
router.get('/admin/books', /* adminOnly, */ getBooksAdmin);
router.use('/authors', authorRoutes);
router.use('/categories', categoryRoutes);
router.use('/publishers', publisherRoutes);
router.use('/reservations', reservationRoutes);

export default router;
