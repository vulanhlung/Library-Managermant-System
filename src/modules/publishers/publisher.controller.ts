import { Request, Response } from 'express';
import { validateOrReject } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { PublisherService } from './publisher.service';
import { CreatePublisherDto } from './dto/create-publisher.dto';
import { UpdatePublisherDto } from './dto/update-publisher.dto';
import { SearchPublisherDto } from './dto/search-publisher.dto';

const service = new PublisherService();

export class PublisherController {
  async getAll(req: Request, res: Response) {
    const dto = plainToInstance(SearchPublisherDto, req.query);
    const publishers = await service.findAll(dto);
    res.json(publishers);
  }

  async getById(req: Request, res: Response) {
    const id = Number(req.params.id);
    const publisher = await service.findOne(id);
    if (!publisher) return res.status(404).json({ message: 'Publisher not found' });
    res.json(publisher);
  }

  async create(req: Request, res: Response) {
    try {
      const dto = plainToInstance(CreatePublisherDto, req.body);
      await validateOrReject(dto);
      const publisher = await service.create(dto);
      res.status(201).json(publisher);
    } catch (err) {
      res.status(400).json({ message: 'Validation failed', errors: err });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const dto = plainToInstance(UpdatePublisherDto, req.body);
      await validateOrReject(dto);
      const updated = await service.update(id, dto);
      if (!updated) return res.status(404).json({ message: 'Publisher not found' });
      res.json(updated);
    } catch (err) {
      res.status(400).json({ message: 'Validation failed', errors: err });
    }
  }

  async delete(req: Request, res: Response) {
    const id = Number(req.params.id);
    await service.remove(id);
    res.json({ message: 'Publisher deleted' });
  }
}
