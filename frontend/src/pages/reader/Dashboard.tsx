import { useAuth } from '@/contexts/AuthContext';
import { borrowRecords, reservations, books } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, BookMarked, Clock, History, Home, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export default function ReaderDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleRenew = (bookTitle: string) => {
    toast.success(`Successfully renewed "${bookTitle}"`);
  };

  const handleCancel = (bookTitle: string) => {
    toast.success(`Cancelled reservation for "${bookTitle}"`);
  };

  const userBorrows = borrowRecords.filter(
    (r) => r.user_id === user?.id && r.status === 'borrowed'
  );
  const userOverdue = borrowRecords.filter(
    (r) => r.user_id === user?.id && r.status === 'overdue'
  );
  const userReservations = reservations.filter((r) => r.user_id === user?.id);
  const userHistory = borrowRecords.filter(
    (r) => r.user_id === user?.id && r.status === 'returned'
  );

  const getBook = (bookId: number) => books.find((b) => b.id === bookId);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground">Here's an overview of your library activity</p>
        </div>
        <Button variant="outline" onClick={() => navigate('/')}>
          <Home className="h-4 w-4 mr-2" />
          Back to Home
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card 
          className="shadow-elegant hover:shadow-hover transition-smooth cursor-pointer"
          onClick={() => navigate('/reader/borrowed')}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Borrowed</CardTitle>
            <BookOpen className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userBorrows.length}</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              Currently reading
              <ArrowRight className="h-3 w-3" />
            </p>
          </CardContent>
        </Card>

        <Card 
          className="shadow-elegant hover:shadow-hover transition-smooth cursor-pointer"
          onClick={() => navigate('/reader/borrowed')}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            <Clock className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{userOverdue.length}</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              Need to return
              <ArrowRight className="h-3 w-3" />
            </p>
          </CardContent>
        </Card>

        <Card 
          className="shadow-elegant hover:shadow-hover transition-smooth cursor-pointer"
          onClick={() => navigate('/reader/reservations')}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reservations</CardTitle>
            <BookMarked className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userReservations.length}</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              Pending books
              <ArrowRight className="h-3 w-3" />
            </p>
          </CardContent>
        </Card>

        <Card 
          className="shadow-elegant hover:shadow-hover transition-smooth cursor-pointer"
          onClick={() => navigate('/reader/history')}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">History</CardTitle>
            <History className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userHistory.length}</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              Books read
              <ArrowRight className="h-3 w-3" />
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-elegant">
          <CardHeader>
            <CardTitle>Currently Borrowed</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {userBorrows.length > 0 ? (
              userBorrows.map((borrow) => {
                const book = getBook(borrow.book_id);
                const daysLeft = Math.ceil(
                  (new Date(borrow.due_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
                );

                return (
                  <div key={borrow.id} className="flex items-start gap-4 p-4 border rounded-lg">
                    <div className="w-16 h-24 rounded overflow-hidden bg-muted shrink-0">
                      <img
                        src={book?.cover_url}
                        alt={book?.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold truncate">{book?.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        Due: {new Date(borrow.due_date).toLocaleDateString()}
                      </p>
                      <Badge variant={daysLeft > 3 ? 'default' : 'destructive'} className="mt-2">
                        {daysLeft > 0 ? `${daysLeft} days left` : 'Overdue'}
                      </Badge>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRenew(book?.title || '');
                      }}
                    >
                      Renew
                    </Button>
                  </div>
                );
              })
            ) : (
              <p className="text-muted-foreground text-center py-8">No borrowed books</p>
            )}
          </CardContent>
        </Card>

        <Card className="shadow-elegant">
          <CardHeader>
            <CardTitle>My Reservations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {userReservations.length > 0 ? (
              userReservations.map((reservation) => {
                const book = getBook(reservation.book_id);
                return (
                  <div key={reservation.id} className="flex items-start gap-4 p-4 border rounded-lg">
                    <div className="w-16 h-24 rounded overflow-hidden bg-muted shrink-0">
                      <img
                        src={book?.cover_url}
                        alt={book?.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold truncate">{book?.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        Reserved: {new Date(reservation.reservation_date).toLocaleDateString()}
                      </p>
                      <Badge
                        variant={
                          reservation.status === 'approved'
                            ? 'default'
                            : reservation.status === 'pending'
                            ? 'secondary'
                            : 'destructive'
                        }
                        className="mt-2 capitalize"
                      >
                        {reservation.status}
                      </Badge>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCancel(book?.title || '');
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                );
              })
            ) : (
              <p className="text-muted-foreground text-center py-8">No active reservations</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
