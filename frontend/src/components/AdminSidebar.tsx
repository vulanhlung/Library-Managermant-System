import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  BookOpen,
  Users,
  BookMarked,
  MessageSquare,
  Bell,
  Settings,
  ArrowLeftRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { hasPermission } from '@/utils/permissions';

const menuItems = [
  { title: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard', permission: 'view_dashboard' as const },
  { title: 'Books', icon: BookOpen, path: '/admin/books', permission: 'manage_books' as const },
  { title: 'Borrow/Return', icon: ArrowLeftRight, path: '/admin/borrow', permission: 'manage_borrow' as const },
  { title: 'Reservations', icon: BookMarked, path: '/admin/reservations', permission: 'manage_reservations' as const },
  { title: 'Reviews', icon: MessageSquare, path: '/admin/reviews', permission: 'manage_reviews' as const },
  { title: 'Users', icon: Users, path: '/admin/users', permission: 'manage_users' as const },
  { title: 'Notifications', icon: Bell, path: '/admin/notifications', permission: 'manage_notifications' as const },
  { title: 'Settings', icon: Settings, path: '/admin/settings', permission: 'manage_settings' as const },
];

interface AdminSidebarProps {
  isCollapsed?: boolean;
}

export function AdminSidebar({ isCollapsed = false }: AdminSidebarProps) {
  const { user } = useAuth();

  // Filter menu items based on user permissions
  const visibleMenuItems = menuItems.filter((item) => 
    user ? hasPermission(user.role, item.permission) : false
  );

  return (
    <aside
      className={cn(
        'bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-smooth flex flex-col',
        isCollapsed ? 'w-16' : 'w-64'
      )}
    >
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          {!isCollapsed && (
            <div className="flex-1">
              <p className="text-sm font-medium truncate">{user?.name}</p>
              <p className="text-xs text-sidebar-foreground/70 capitalize">{user?.role}</p>
            </div>
          )}
        </div>
      </div>

      <nav className="flex-1 p-2 space-y-1">
        {visibleMenuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg transition-smooth',
                isActive
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
                  : 'hover:bg-sidebar-accent/50'
              )
            }
          >
            <item.icon className="h-5 w-5 shrink-0" />
            {!isCollapsed && <span>{item.title}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
