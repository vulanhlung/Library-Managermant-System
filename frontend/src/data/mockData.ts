// Mock data types
export type UserRole = 'admin' | 'librarian' | 'reader';

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  phone?: string;
  address?: string;
  avatar?: string;
  created_at: string;
}

export interface Author {
  id: number;
  name: string;
  bio?: string;
  birth_year?: number;
}

export interface Publisher {
  id: number;
  name: string;
  address?: string;
  website?: string;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
}

export interface Book {
  id: number;
  title: string;
  isbn: string;
  author_id: number;
  publisher_id: number;
  category_id: number;
  published_year: number;
  description?: string;
  cover_url?: string;
  total_copies: number;
  available_copies: number;
  created_at: string;
}

export interface BorrowRecord {
  id: number;
  user_id: number;
  book_id: number;
  borrow_date: string;
  due_date: string;
  return_date?: string;
  fine_amount?: number;
  status: 'borrowed' | 'returned' | 'overdue';
}

export interface Reservation {
  id: number;
  user_id: number;
  book_id: number;
  reservation_date: string;
  status: 'pending' | 'approved' | 'rejected' | 'fulfilled' | 'cancelled';
  expiry_date: string;
}

export interface Review {
  id: number;
  user_id: number;
  book_id: number;
  rating: number;
  comment?: string;
  created_at: string;
}

export interface Notification {
  id: number;
  user_id: number;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  is_read: boolean;
  created_at: string;
}

// Mock data
export const users: User[] = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@library.com',
    password: 'admin123',
    role: 'admin',
    phone: '0123456789',
    address: '123 Admin St',
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 2,
    name: 'Nguyen Van A',
    email: 'librarian@library.com',
    password: 'lib123',
    role: 'librarian',
    phone: '0987654321',
    address: '456 Librarian Ave',
    created_at: '2024-01-15T00:00:00Z',
  },
  {
    id: 3,
    name: 'Tran Thi B',
    email: 'reader@library.com',
    password: 'reader123',
    role: 'reader',
    phone: '0912345678',
    address: '789 Reader Rd',
    created_at: '2024-02-01T00:00:00Z',
  },
  {
    id: 4,
    name: 'Le Van C',
    email: 'reader2@library.com',
    password: 'reader123',
    role: 'reader',
    phone: '0934567890',
    address: '321 Book St',
    created_at: '2024-02-15T00:00:00Z',
  },
];

export const authors: Author[] = [
  { id: 1, name: 'J.K. Rowling', bio: 'British author, best known for Harry Potter series', birth_year: 1965 },
  { id: 2, name: 'George Orwell', bio: 'English novelist and essayist', birth_year: 1903 },
  { id: 3, name: 'Haruki Murakami', bio: 'Japanese author', birth_year: 1949 },
  { id: 4, name: 'Yuval Noah Harari', bio: 'Israeli historian and author', birth_year: 1976 },
  { id: 5, name: 'F. Scott Fitzgerald', bio: 'American novelist', birth_year: 1896 },
];

export const publishers: Publisher[] = [
  { id: 1, name: 'Bloomsbury Publishing', address: 'London, UK', website: 'www.bloomsbury.com' },
  { id: 2, name: 'Penguin Books', address: 'London, UK', website: 'www.penguin.com' },
  { id: 3, name: 'Vintage Books', address: 'New York, USA', website: 'www.vintage.com' },
  { id: 4, name: 'Harper Collins', address: 'New York, USA', website: 'www.harpercollins.com' },
];

export const categories: Category[] = [
  { id: 1, name: 'Fiction', description: 'Fictional literature' },
  { id: 2, name: 'Science Fiction', description: 'Science fiction novels' },
  { id: 3, name: 'Non-Fiction', description: 'Non-fictional works' },
  { id: 4, name: 'History', description: 'Historical books' },
  { id: 5, name: 'Classic', description: 'Classic literature' },
];

export const books: Book[] = [
  {
    id: 1,
    title: "Harry Potter and the Philosopher's Stone",
    isbn: '978-0747532699',
    author_id: 1,
    publisher_id: 1,
    category_id: 1,
    published_year: 1997,
    description: 'First book in the Harry Potter series',
    cover_url: 'https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=400',
    total_copies: 5,
    available_copies: 2,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 2,
    title: '1984',
    isbn: '978-0451524935',
    author_id: 2,
    publisher_id: 2,
    category_id: 2,
    published_year: 1949,
    description: 'Dystopian social science fiction novel',
    cover_url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
    total_copies: 4,
    available_copies: 1,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 3,
    title: 'Norwegian Wood',
    isbn: '978-0375704024',
    author_id: 3,
    publisher_id: 3,
    category_id: 1,
    published_year: 1987,
    description: 'Coming-of-age novel set in late 1960s Tokyo',
    cover_url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400',
    total_copies: 3,
    available_copies: 3,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 4,
    title: 'Sapiens: A Brief History of Humankind',
    isbn: '978-0062316110',
    author_id: 4,
    publisher_id: 4,
    category_id: 3,
    published_year: 2011,
    description: 'Explores human history and evolution',
    cover_url: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400',
    total_copies: 6,
    available_copies: 4,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 5,
    title: 'The Great Gatsby',
    isbn: '978-0743273565',
    author_id: 5,
    publisher_id: 2,
    category_id: 5,
    published_year: 1925,
    description: 'Classic American novel about the Jazz Age',
    cover_url: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400',
    total_copies: 5,
    available_copies: 5,
    created_at: '2024-01-01T00:00:00Z',
  },
];

export const borrowRecords: BorrowRecord[] = [
  {
    id: 1,
    user_id: 3,
    book_id: 1,
    borrow_date: '2024-09-01T00:00:00Z',
    due_date: '2024-09-15T00:00:00Z',
    return_date: '2024-09-14T00:00:00Z',
    status: 'returned',
  },
  {
    id: 2,
    user_id: 3,
    book_id: 2,
    borrow_date: '2024-10-01T00:00:00Z',
    due_date: '2024-10-15T00:00:00Z',
    status: 'borrowed',
  },
  {
    id: 3,
    user_id: 4,
    book_id: 1,
    borrow_date: '2024-10-05T00:00:00Z',
    due_date: '2024-10-19T00:00:00Z',
    status: 'borrowed',
  },
  {
    id: 4,
    user_id: 4,
    book_id: 4,
    borrow_date: '2024-09-20T00:00:00Z',
    due_date: '2024-10-04T00:00:00Z',
    status: 'overdue',
    fine_amount: 5,
  },
];

export const reservations: Reservation[] = [
  {
    id: 1,
    user_id: 3,
    book_id: 2,
    reservation_date: '2024-10-10T00:00:00Z',
    status: 'pending',
    expiry_date: '2024-10-24T00:00:00Z',
  },
  {
    id: 2,
    user_id: 4,
    book_id: 1,
    reservation_date: '2024-10-08T00:00:00Z',
    status: 'approved',
    expiry_date: '2024-10-22T00:00:00Z',
  },
];

export const reviews: Review[] = [
  {
    id: 1,
    user_id: 3,
    book_id: 1,
    rating: 5,
    comment: 'Absolutely magical! A wonderful start to an incredible series.',
    created_at: '2024-09-15T00:00:00Z',
  },
  {
    id: 2,
    user_id: 4,
    book_id: 2,
    rating: 4,
    comment: 'Thought-provoking and eerily relevant today.',
    created_at: '2024-09-20T00:00:00Z',
  },
  {
    id: 3,
    user_id: 3,
    book_id: 4,
    rating: 5,
    comment: 'Mind-blowing perspective on human history.',
    created_at: '2024-09-25T00:00:00Z',
  },
];

export const notifications: Notification[] = [
  {
    id: 1,
    user_id: 3,
    title: 'Book Due Soon',
    message: 'Your borrowed book "1984" is due in 2 days.',
    type: 'warning',
    is_read: false,
    created_at: '2024-10-13T00:00:00Z',
  },
  {
    id: 2,
    user_id: 4,
    title: 'Overdue Book',
    message: 'Your book "Sapiens" is overdue. Please return it to avoid fines.',
    type: 'error',
    is_read: false,
    created_at: '2024-10-05T00:00:00Z',
  },
  {
    id: 3,
    user_id: 4,
    title: 'Reservation Approved',
    message: 'Your reservation for "Harry Potter" has been approved.',
    type: 'success',
    is_read: true,
    created_at: '2024-10-08T00:00:00Z',
  },
];
