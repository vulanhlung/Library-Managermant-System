import { useAuth } from '@/contexts/AuthContext';
import { reservations, books } from '@/data/mockData';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export default function Reservations() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const userReservations = reservations.filter((r) => r.user_id === user?.id);

  const getBook = (bookId: number) => books.find((b) => b.id === bookId);

  const handleCancel = (bookTitle: string) => {
    toast.success(`Cancelled reservation for "${bookTitle}"`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" onClick={() => navigate('/reader/dashboard')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>
        <div>
          <h1 className="text-3xl font-bold">My Reservations</h1>
          <p className="text-muted-foreground">View all your book reservations</p>
        </div>
      </div>

      <div className="grid gap-4">
        {userReservations.length > 0 ? (
          userReservations.map((reservation) => {
            const book = getBook(reservation.book_id);

            return (
              <Card key={reservation.id} className="shadow-elegant hover:shadow-hover transition-smooth">
                <CardContent className="p-6">
                  <div className="flex items-start gap-6">
                    <div className="w-24 h-36 rounded overflow-hidden bg-muted shrink-0">
                      <img
                        src={book?.cover_url}
                        alt={book?.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 space-y-3">
                      <div>
                        <h3 className="text-xl font-semibold">{book?.title}</h3>
                        <p className="text-muted-foreground">{book?.isbn}</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-muted-foreground">Reserved on:</span>
                          <span>{new Date(reservation.reservation_date).toLocaleDateString()}</span>
                        </div>
                        {reservation.expiry_date && (
                          <div className="flex items-center gap-4 text-sm">
                            <span className="text-muted-foreground">Expires:</span>
                            <span>{new Date(reservation.expiry_date).toLocaleDateString()}</span>
                          </div>
                        )}
                      </div>
                      <Badge
                        variant={
                          reservation.status === 'approved'
                            ? 'default'
                            : reservation.status === 'pending'
                            ? 'secondary'
                            : 'destructive'
                        }
                        className="capitalize"
                      >
                        {reservation.status}
                      </Badge>
                    </div>
                    <div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleCancel(book?.title || '')}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        ) : (
          <Card className="shadow-elegant">
            <CardContent className="p-12">
              <p className="text-muted-foreground text-center">You have no active reservations</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
