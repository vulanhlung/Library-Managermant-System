import { AppDataSource } from '../../../ormconfig';
import { Repository, Like } from 'typeorm';
import { Category } from './entities/Category';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

export class CategoryService {
  private readonly repo: Repository<Category>;

  constructor() {
    this.repo = AppDataSource.getRepository(Category);
  }

  async findAll(name?: string): Promise<Category[]> {
    const where = name ? { name: Like(`%${name}%`) } : {};
    return this.repo.find({
      where,
      relations: ['books'],
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Category | null> {
    return this.repo.findOne({
      where: { id },
      relations: ['books'],
    });
  }

  async create(data: CreateCategoryDto): Promise<Category> {
    const category = this.repo.create(data);
    return this.repo.save(category);
  }

  async update(id: number, data: UpdateCategoryDto): Promise<Category | null> {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.repo.delete(id);
  }
}
