import { AppDataSource } from '../../../ormconfig';
import { Repository, Like } from 'typeorm';
import { Publisher } from './entities/Publisher';
import { CreatePublisherDto } from './dto/create-publisher.dto';
import { UpdatePublisherDto } from './dto/update-publisher.dto';
import { SearchPublisherDto } from './dto/search-publisher.dto';

export class PublisherService {
  private readonly repo: Repository<Publisher>;

  constructor() {
    this.repo = AppDataSource.getRepository(Publisher);
  }

  async findAll(where?: SearchPublisherDto): Promise<Publisher[]> {
    const criteria: any = {};

    if (where?.name) criteria.name = Like(`%${where.name}%`);
    if (where?.address) criteria.address = Like(`%${where.address}%`);
    if (where?.phone) criteria.phone = Like(`%${where.phone}%`);
    if (where?.email) criteria.email = Like(`%${where.email}%`);

    return this.repo.find({
      where: criteria,
      relations: ['books'],
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Publisher | null> {
    return this.repo.findOne({
      where: { id },
      relations: ['books'],
    });
  }

  async create(data: CreatePublisherDto): Promise<Publisher> {
    const publisher = this.repo.create(data);
    return this.repo.save(publisher);
  }

  async update(id: number, data: UpdatePublisherDto): Promise<Publisher | null> {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.repo.delete(id);
  }
}
