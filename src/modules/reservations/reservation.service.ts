// src/modules/reservations/reservation.service.ts
import { AppDataSource } from '../../../ormconfig';
import { Reservation } from './entities/Reservation';
import { ReservationStatus } from './enums/reservation-status.enum';
import { Book } from '@/modules/books/entities/Book';
import { User } from '@/modules/users/entities/User';
import { SearchReservation } from './dto/search-reservation.dto';

export class ReservationService {
  private reservationRepository = AppDataSource.getRepository(Reservation);
  private bookRepository = AppDataSource.getRepository(Book);
  private userRepository = AppDataSource.getRepository(User);

  async getAll(query: SearchReservation) {
    const qb = this.reservationRepository
      .createQueryBuilder('r')
      .leftJoinAndSelect('r.user', 'user')
      .leftJoinAndSelect('r.book', 'book')
      .orderBy('r.reserveDate', 'DESC');

    if (query.status) qb.andWhere('r.status = :status', { status: query.status });
    if (query.bookTitle) qb.andWhere('book.title LIKE :title', { title: `%${query.bookTitle}%` });
    if (query.userName) qb.andWhere('user.name LIKE :userName', { userName: `%${query.userName}%` });
    if (query.fromDate && query.toDate) {
      qb.andWhere('r.reserveDate BETWEEN :from AND :to', {
        from: query.fromDate,
        to: query.toDate,
      });
    }

    const page = query.page ?? 1;
    const limit = query.limit ?? 10;

    const [data, total] = await qb.skip((page - 1) * limit).take(limit).getManyAndCount();

    return { data, total, page, limit };
  }

  /**
   * Tạo đặt chỗ mới theo bookId
   */
  async create(bookId: number, userId: number, note?: string) {
    const user = await this.userRepository.findOneByOrFail({ id: userId });
    const book = await this.bookRepository.findOneByOrFail({ id: bookId });

    // Kiểm tra nếu user đã có pending reservation cho cuốn này
    const existing = await this.reservationRepository.findOne({
      where: {
        book: { id: bookId },
        user: { id: userId },
        status: ReservationStatus.PENDING,
      },
    });
    if (existing) throw new Error('Bạn đã đặt chỗ cuốn sách này rồi.');

    // Tính expiresAt (hết hạn giữ chỗ)
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 3);

    const reservation = this.reservationRepository.create({
      user,
      book,
      note,
      status: ReservationStatus.PENDING,
      expiresAt,
    });

    const saved = await this.reservationRepository.save(reservation);

    return this.reservationRepository.findOne({
      where: { id: saved.id },
      relations: ['book'],
    });
  }

  /**
   * Lấy danh sách đặt chỗ của user hiện tại
   */
  async getUserReservations(userId: number) {
    return this.reservationRepository.find({
      where: { user: { id: userId } },
      relations: ['book'],
      order: { reserveDate: 'DESC' },
    });
  }

  /**
   * Hủy đặt chỗ (người dùng)
   */
  async cancel(reservationId: number, userId: number) {
    const reservation = await this.reservationRepository.findOne({
      where: { id: reservationId, user: { id: userId } },
    });

    if (!reservation) throw new Error('Không tìm thấy đặt chỗ này.');
    if (reservation.status === ReservationStatus.CANCELLED)
      throw new Error('Đặt chỗ này đã bị hủy trước đó.');

    reservation.status = ReservationStatus.CANCELLED;
    reservation.cancelledAt = new Date();

    return this.reservationRepository.save(reservation);
  }

  /**
   * Duyệt đặt chỗ (chỉ thư viện)
   */
  async approve(reservationId: number) {
    const reservation = await this.reservationRepository.findOneByOrFail({ id: reservationId });

    reservation.status = ReservationStatus.APPROVED;
    reservation.approvedAt = new Date();

    return this.reservationRepository.save(reservation);
  }
}
