import { Request, Response } from 'express';
import { BookService } from './book.service';
import { validateDto } from '@/utils/validateDto';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

const service = new BookService();

function handleError(res: Response, error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  return res.status(500).json({ success: false, message });
}

export const getBooks = async (req: Request, res: Response) => {
  try {
    const page = parseInt((req.query.page as string) || '1', 10);
    const limit = parseInt((req.query.limit as string) || '20', 10);
    const data = await service.findAll(page, limit);
    return res.json({ success: true, ...data });
  } catch (error) {
    return handleError(res, error);
  }
};

export const getBookById = async (req: Request, res: Response) => {
  try {
    const book = await service.findOne(Number(req.params.id));
    if (!book) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy sách' });
    }
    return res.json({ success: true, data: book });
  } catch (error) {
    return handleError(res, error);
  }
};

export const createBook = async (req: Request, res: Response) => {
  try {
    // ✅ validate body theo DTO, trả về kiểu CreateBookDto
    const dto = await validateDto(CreateBookDto, req.body);
    const created = await service.create(dto);
    return res.status(201).json({ success: true, data: created });
  } catch (error) {
    return handleError(res, error);
  }
};

export const updateBook = async (req: Request, res: Response) => {
  try {
    // ✅ validate body theo DTO, trả về kiểu UpdateBookDto
    const dto = await validateDto(UpdateBookDto, req.body);
    const updated = await service.update(Number(req.params.id), dto);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy sách' });
    }
    return res.json({ success: true, data: updated });
  } catch (error) {
    return handleError(res, error);
  }
};

export const deleteBook = async (req: Request, res: Response) => {
  try {
    const ok = await service.remove(Number(req.params.id));
    if (!ok) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy sách' });
    }
    return res.json({ success: true, message: 'Xóa thành công' });
  } catch (error) {
    return handleError(res, error);
  }
};
