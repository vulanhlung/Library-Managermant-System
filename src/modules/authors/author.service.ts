import { AppDataSource } from '../../../ormconfig';
import { Author } from './entities/Author';
import { CreateAuthorDto } from './dto/create-author.dto';
import { UpdateAuthorDto } from './dto/update-author.dto';
import { SearchAuthorDto } from './dto/search-author.dto';
import { Repository, Like } from 'typeorm';

export class AuthorService {
  private readonly repo: Repository<Author>;

  constructor() {
    this.repo = AppDataSource.getRepository(Author);
  }

  async findAll(where?: SearchAuthorDto): Promise<Author[]> {
    const criteria: Partial<Record<keyof SearchAuthorDto, any>> = {};

    if (where?.name) criteria.name = Like(`%${where.name}%`);
    if (where?.biography) criteria.biography = Like(`%${where.biography}%`);

    return this.repo.find({
      where: criteria,
      relations: ['books'],
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Author> {
    const author = await this.repo.findOne({
      where: { id },
      relations: ['books'],
    });
    if (!author) throw new Error('Không tìm thấy tác giả');
    return author;
  }

  async create(data: CreateAuthorDto): Promise<Author> {
    const author = this.repo.create(data);
    return this.repo.save(author);
  }

  async update(id: number, data: UpdateAuthorDto): Promise<Author | null> {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.repo.delete(id);
  }
}
