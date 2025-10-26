import { Book, authors, User } from '@/data/mockData';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye, BookOpen, BookMarked } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

interface BookCardProps {
  book: Book;
  onViewDetails: (book: Book) => void;
  showQR?: boolean;
  user?: User | null;
}

export function BookCard({ book, onViewDetails, showQR = false, user }: BookCardProps) {
  const navigate = useNavigate();
  const author = authors.find((a) => a.id === book.author_id);
  const isAvailable = book.available_copies > 0;

  const handleBorrow = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (!isAvailable) {
      toast.error('Book is not available');
      return;
    }
    
    toast.success(`Successfully borrowed "${book.title}"`);
  };

  const handleReserve = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    
    toast.success(`Successfully reserved "${book.title}"`);
  };

  return (
    <Card className="group hover:shadow-hover transition-smooth overflow-hidden">
      <div className="relative aspect-[2/3] overflow-hidden bg-muted">
        <img
          src={book.cover_url || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400'}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
        />
        {showQR && (
          <div className="absolute bottom-2 right-2 bg-card p-1 rounded">
            <QRCodeSVG value={`BOOK-${book.isbn}`} size={40} />
          </div>
        )}
        <div className="absolute top-2 right-2">
          <Badge variant={isAvailable ? 'default' : 'destructive'} className="shadow-lg">
            {isAvailable ? `${book.available_copies} Available` : 'Unavailable'}
          </Badge>
        </div>
      </div>
      <CardContent className="p-4 space-y-2">
        <h3 className="font-semibold text-lg line-clamp-2 min-h-[3.5rem]">{book.title}</h3>
        <p className="text-sm text-muted-foreground">{author?.name || 'Unknown Author'}</p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <BookOpen className="h-3 w-3" />
          <span>{book.published_year}</span>
        </div>
        <div className="flex gap-2 mt-2">
          <Button
            onClick={() => onViewDetails(book)}
            variant="outline"
            size="sm"
            className="flex-1"
          >
            <Eye className="h-4 w-4 mr-2" />
            View Details
          </Button>
          {user?.role === 'reader' && (
            isAvailable ? (
              <Button
                onClick={handleBorrow}
                size="sm"
                className="flex-1 bg-gradient-primary"
              >
                <BookOpen className="h-4 w-4 mr-2" />
                Borrow
              </Button>
            ) : (
              <Button
                onClick={handleReserve}
                size="sm"
                className="flex-1 bg-gradient-primary"
              >
                <BookMarked className="h-4 w-4 mr-2" />
                Reserve
              </Button>
            )
          )}
        </div>
      </CardContent>
    </Card>
  );
}
