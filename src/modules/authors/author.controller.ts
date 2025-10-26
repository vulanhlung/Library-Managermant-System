import { Request, Response } from 'express';
import { AuthorService } from './author.service';
import { CreateAuthorDto } from './dto/create-author.dto';
import { UpdateAuthorDto } from './dto/update-author.dto';
import { SearchAuthorDto } from './dto/search-author.dto';
import { validateOrReject } from 'class-validator';
import { plainToInstance } from 'class-transformer';

const service = new AuthorService();

export class AuthorController {
  async getAll(req: Request, res: Response) {
    const dto = plainToInstance(SearchAuthorDto, req.query);
    const authors = await service.findAll(dto);
    res.json(authors);
  }

  async getById(req: Request, res: Response) {
    const id = Number(req.params.id);
    const author = await service.findOne(id);
    if (!author) return res.status(404).json({ message: 'Author not found' });
    res.json(author);
  }

  async create(req: Request, res: Response) {
    try {
      const dto = plainToInstance(CreateAuthorDto, req.body);
      await validateOrReject(dto);
      const newAuthor = await service.create(dto);
      res.status(201).json(newAuthor);
    } catch (err) {
      res.status(400).json({ message: 'Validation failed', errors: err });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const dto = plainToInstance(UpdateAuthorDto, req.body);
      await validateOrReject(dto);
      const updated = await service.update(id, dto);
      if (!updated) return res.status(404).json({ message: 'Author not found' });
      res.json(updated);
    } catch (err) {
      res.status(400).json({ message: 'Validation failed', errors: err });
    }
  }

  async delete(req: Request, res: Response) {
    const id = Number(req.params.id);
    await service.remove(id);
    res.json({ message: 'Author deleted' });
  }
}
