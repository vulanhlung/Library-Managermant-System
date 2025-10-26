// src/modules/books/book.service.ts
import { AppDataSource } from '../../../ormconfig';
import { Repository, DeepPartial } from 'typeorm';
import { Book } from './entities/Book';
import { Author } from '@/modules/authors/entities/Author';
import { Category } from '@/modules/categories/entities/Category';
import { Publisher } from '@/modules/publishers/entities/Publisher';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { BookStatus } from './enums/book-status.enum';

export class BookService {
  private repo: Repository<Book>;
  private authorRepo: Repository<Author>;
  private categoryRepo: Repository<Category>;
  private publisherRepo: Repository<Publisher>;

  constructor() {
    this.repo = AppDataSource.getRepository(Book);
    this.authorRepo = AppDataSource.getRepository(Author);
    this.categoryRepo = AppDataSource.getRepository(Category);
    this.publisherRepo = AppDataSource.getRepository(Publisher);
  }

  async findAll(page = 1, limit = 20) {
    const [items, total] = await this.repo.findAndCount({
      relations: ['author', 'category', 'publisher'],
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' },
    });
    return { items, total, page, limit };
  }

  async findOne(id: number) {
    return this.repo.findOne({
      where: { id },
      relations: ['author', 'category', 'publisher', 'copies'],
    });
  }

  async create(payload: CreateBookDto) {
    const bookData: DeepPartial<Book> = {
      title: payload.title,
      publishedYear: payload.publishedYear,
      totalCopies: payload.totalCopies ?? 0,
      availableCopies: payload.availableCopies ?? payload.totalCopies ?? 0,
      status: payload.status ?? BookStatus.AVAILABLE,
    };

    const book = this.repo.create(bookData);

    if (payload.authorId) {
      const author = await this.authorRepo.findOneBy({ id: payload.authorId });
      if (author) book.author = author;
    }
    if (payload.categoryId) {
      const category = await this.categoryRepo.findOneBy({ id: payload.categoryId });
      if (category) book.category = category;
    }
    if (payload.publisherId) {
      const publisher = await this.publisherRepo.findOneBy({ id: payload.publisherId });
      if (publisher) book.publisher = publisher;
    }

    return this.repo.save(book);
  }

  async update(id: number, payload: UpdateBookDto) {
    const book = await this.repo.findOneBy({ id });
    if (!book) return null;

    if (payload.title !== undefined) book.title = payload.title;
    if (payload.publishedYear !== undefined) book.publishedYear = payload.publishedYear;
    if (payload.totalCopies !== undefined) book.totalCopies = payload.totalCopies;
    if (payload.availableCopies !== undefined) book.availableCopies = payload.availableCopies;
    if (payload.status !== undefined) book.status = payload.status;

    if (payload.authorId !== undefined) {
      const author = await this.authorRepo.findOneBy({ id: payload.authorId });
      book.author = author ?? null;
    }
    if (payload.categoryId !== undefined) {
      const category = await this.categoryRepo.findOneBy({ id: payload.categoryId });
      book.category = category ?? null;
    }
    if (payload.publisherId !== undefined) {
      const publisher = await this.publisherRepo.findOneBy({ id: payload.publisherId });
      book.publisher = publisher ?? null;
    }

    return this.repo.save(book);
  }

  async remove(id: number) {
    const book = await this.repo.findOneBy({ id });
    if (!book) return false;
    await this.repo.remove(book);
    return true;
  }
}
