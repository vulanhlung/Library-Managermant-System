import { useAuth } from '@/contexts/AuthContext';
import { borrowRecords, books } from '@/data/mockData';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export default function History() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleWriteReview = (bookTitle: string) => {
    toast.info(`Review feature for "${bookTitle}" coming soon!`);
  };

  const handleBorrowAgain = (bookTitle: string) => {
    toast.success(`Added "${bookTitle}" to your borrow list`);
  };

  const userHistory = borrowRecords.filter(
    (r) => r.user_id === user?.id && r.status === 'returned'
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
          <h1 className="text-3xl font-bold">Reading History</h1>
          <p className="text-muted-foreground">View all books you've read</p>
        </div>
      </div>

      <div className="grid gap-4">
        {userHistory.length > 0 ? (
          userHistory.map((record) => {
            const book = getBook(record.book_id);

            return (
              <Card key={record.id} className="shadow-elegant hover:shadow-hover transition-smooth">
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
                          <span>{new Date(record.borrow_date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-muted-foreground">Returned:</span>
                          <span>{record.return_date ? new Date(record.return_date).toLocaleDateString() : 'N/A'}</span>
                        </div>
                      </div>
                      <Badge variant="outline" className="capitalize">
                        {record.status}
                      </Badge>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleWriteReview(book?.title || '')}
                      >
                        <Star className="h-4 w-4 mr-2" />
                        Write Review
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleBorrowAgain(book?.title || '')}
                      >
                        Borrow Again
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
              <p className="text-muted-foreground text-center">No reading history yet. Start borrowing books!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
