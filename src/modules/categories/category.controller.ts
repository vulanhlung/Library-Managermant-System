import { Request, Response } from 'express';
import { validateOrReject } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

const service = new CategoryService();

export class CategoryController {
  async getAll(req: Request, res: Response) {
    const name = typeof req.query.name === 'string' ? req.query.name : undefined;
    const categories = await service.findAll(name);
    res.json(categories);
  }

  async getById(req: Request, res: Response) {
    const id = Number(req.params.id);
    const category = await service.findOne(id);
    if (!category) return res.status(404).json({ message: 'Category not found' });
    res.json(category);
  }

  async create(req: Request, res: Response) {
    try {
      const dto = plainToInstance(CreateCategoryDto, req.body);
      await validateOrReject(dto);
      const category = await service.create(dto);
      res.status(201).json(category);
    } catch (err) {
      res.status(400).json({ message: 'Validation failed', errors: err });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const dto = plainToInstance(UpdateCategoryDto, req.body);
      await validateOrReject(dto);
      const updated = await service.update(id, dto);
      if (!updated) return res.status(404).json({ message: 'Category not found' });
      res.json(updated);
    } catch (err) {
      res.status(400).json({ message: 'Validation failed', errors: err });
    }
  }

  async delete(req: Request, res: Response) {
    const id = Number(req.params.id);
    await service.remove(id);
    res.json({ message: 'Category deleted' });
  }
}
