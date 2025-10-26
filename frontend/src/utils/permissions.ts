import { UserRole } from '@/data/mockData';

export type Permission =
  | 'view_dashboard'
  | 'manage_books'
  | 'manage_borrow'
  | 'manage_reservations'
  | 'manage_reviews'
  | 'manage_users'
  | 'manage_notifications'
  | 'manage_settings';

const rolePermissions: Record<UserRole, Permission[]> = {
  admin: [
    'view_dashboard',
    'manage_books',
    'manage_borrow',
    'manage_reservations',
    'manage_reviews',
    'manage_users',
    'manage_notifications',
    'manage_settings',
  ],
  librarian: [
    'view_dashboard',
    'manage_books',
    'manage_borrow',
    'manage_reservations',
    'manage_reviews',
  ],
  reader: [],
};

export function hasPermission(role: UserRole, permission: Permission): boolean {
  return rolePermissions[role]?.includes(permission) ?? false;
}

export function hasAnyPermission(role: UserRole, permissions: Permission[]): boolean {
  return permissions.some((permission) => hasPermission(role, permission));
}

export function hasAllPermissions(role: UserRole, permissions: Permission[]): boolean {
  return permissions.every((permission) => hasPermission(role, permission));
}
