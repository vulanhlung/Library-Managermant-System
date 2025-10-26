/* eslint-disable @typescript-eslint/no-misused-promises */
import { Router } from 'express';
import {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} from '../modules/books/book.controller';

// import { adminOnly, librarianOnly } from '@/middleware/auth'; // nếu có middleware

const router = Router();

// Public / normal user routes
// NOTE: giữ '/' vì có vẻ bạn mount router tại app.use('/api/books', bookRouter)
router.get('/', getBooks); // GET  /api/books
router.get('/:id', getBookById); // GET  /api/books/:id

// Admin route (để chung trong file này)
// Nếu cần phân quyền, bật middleware adminOnly ở giữa.
router.get('/admin', /* adminOnly, */ getBooks); // GET /api/books/admin

// Create / Update / Delete
router.post('/', /* librarianOnly, */ createBook); // POST /api/books
router.put('/:id', /* librarianOnly, */ updateBook); // PUT  /api/books/:id
router.patch('/:id', /* librarianOnly, */ updateBook); // PATCH /api/books/:id (hỗ trợ thêm)
router.delete('/:id', /* adminOnly, */ deleteBook); // DELETE /api/books/:id

export default router;
