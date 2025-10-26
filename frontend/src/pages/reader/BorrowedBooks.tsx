import { useAuth } from '@/contexts/AuthContext';
import { borrowRecords, books } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export default function BorrowedBooks() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleRenew = (bookTitle: string) => {
    toast.success(`Successfully renewed "${bookTitle}"`);
  };

  const handleReturn = (bookTitle: string) => {
    toast.success(`Successfully returned "${bookTitle}"`);
  };

  const userBorrows = borrowRecords.filter(
    (r) => r.user_id === user?.id && (r.status === 'borrowed' || r.status === 'overdue')
  );

  const getBook = (bookId: number) => books.find((b) => b.id === bookId);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" onClick={() => navigate('/reader/dashboard')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>
        <div>
          <h1 className="text-3xl font-bold">My Borrowed Books</h1>
          <p className="text-muted-foreground">View all your borrowed and overdue books</p>
        </div>
      </div>

      <div className="grid gap-4">
        {userBorrows.length > 0 ? (
          userBorrows.map((borrow) => {
            const book = getBook(borrow.book_id);
            const daysLeft = Math.ceil(
              (new Date(borrow.due_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
            );
            const isOverdue = daysLeft < 0;

            return (
              <Card key={borrow.id} className="shadow-elegant hover:shadow-hover transition-smooth">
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
                          <span className="text-muted-foreground">Borrowed:</span>
                          <span>{new Date(borrow.borrow_date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-muted-foreground">Due Date:</span>
                          <span className={isOverdue ? 'text-destructive font-semibold' : ''}>
                            {new Date(borrow.due_date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={isOverdue ? 'destructive' : daysLeft > 3 ? 'default' : 'secondary'}>
                          {isOverdue ? `Overdue by ${Math.abs(daysLeft)} days` : `${daysLeft} days left`}
                        </Badge>
                        <Badge variant="outline" className="capitalize">
                          {borrow.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleRenew(book?.title || '')}
                      >
                        Renew
                      </Button>
                      <Button 
                        variant="destructive" 
                        size="sm"
                        onClick={() => handleReturn(book?.title || '')}
                      >
                        Return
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
              <p className="text-muted-foreground text-center">You have no borrowed books at the moment</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
