import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { books, borrowRecords, users, reservations } from '@/data/mockData';
import { BookOpen, Users, ArrowLeftRight, BookMarked } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

export default function AdminDashboard() {
  const totalBooks = books.length;
  const totalCopies = books.reduce((sum, book) => sum + book.total_copies, 0);
  const availableCopies = books.reduce((sum, book) => sum + book.available_copies, 0);
  const borrowedCount = borrowRecords.filter((r) => r.status === 'borrowed').length;
  const overdueCount = borrowRecords.filter((r) => r.status === 'overdue').length;
  const totalUsers = users.filter((u) => u.role === 'reader').length;
  const pendingReservations = reservations.filter((r) => r.status === 'pending').length;

  const borrowData = [
    { name: 'Jan', borrowed: 45 },
    { name: 'Feb', borrowed: 52 },
    { name: 'Mar', borrowed: 48 },
    { name: 'Apr', borrowed: 61 },
    { name: 'May', borrowed: 55 },
    { name: 'Jun', borrowed: 67 },
  ];

  const categoryData = [
    { name: 'Fiction', value: 35 },
    { name: 'Non-Fiction', value: 25 },
    { name: 'Science', value: 20 },
    { name: 'History', value: 12 },
    { name: 'Other', value: 8 },
  ];

  const COLORS = ['hsl(186, 75%, 35%)', 'hsl(30, 90%, 60%)', 'hsl(186, 65%, 55%)', 'hsl(30, 85%, 70%)', 'hsl(186, 55%, 65%)'];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Overview of library statistics and activity</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-elegant hover:shadow-hover transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Books</CardTitle>
            <BookOpen className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalBooks}</div>
            <p className="text-xs text-muted-foreground">
              {availableCopies} of {totalCopies} copies available
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-elegant hover:shadow-hover transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Borrows</CardTitle>
            <ArrowLeftRight className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{borrowedCount}</div>
            <p className="text-xs text-destructive">{overdueCount} overdue</p>
          </CardContent>
        </Card>

        <Card className="shadow-elegant hover:shadow-hover transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsers}</div>
            <p className="text-xs text-muted-foreground">Active readers</p>
          </CardContent>
        </Card>

        <Card className="shadow-elegant hover:shadow-hover transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reservations</CardTitle>
            <BookMarked className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingReservations}</div>
            <p className="text-xs text-muted-foreground">Pending approval</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="shadow-elegant">
          <CardHeader>
            <CardTitle>Borrowing Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={borrowData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="name" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--background))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '0.5rem'
                  }} 
                />
                <Bar dataKey="borrowed" fill="hsl(186, 75%, 35%)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-elegant">
          <CardHeader>
            <CardTitle>Books by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${((percent as number) * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--background))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '0.5rem'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
