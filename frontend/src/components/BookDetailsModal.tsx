import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Book, authors, publishers, categories, reviews as allReviews } from '@/data/mockData';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Star, BookOpen, Calendar, Building2, Tag, BookMarked } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

interface BookDetailsModalProps {
  book: Book | null;
  isOpen: boolean;
  onClose: () => void;
}

export function BookDetailsModal({ book, isOpen, onClose }: BookDetailsModalProps) {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!book) return null;

  const author = authors.find((a) => a.id === book.author_id);
  const publisher = publishers.find((p) => p.id === book.publisher_id);
  const category = categories.find((c) => c.id === book.category_id);
  const bookReviews = allReviews.filter((r) => r.book_id === book.id);
  const avgRating = bookReviews.length > 0
    ? (bookReviews.reduce((sum, r) => sum + r.rating, 0) / bookReviews.length).toFixed(1)
    : 'N/A';

  const handleBorrow = () => {
    if (!user) {
      navigate('/login');
      onClose();
      return;
    }
    
    if (book.available_copies === 0) {
      toast.error('Book is not available');
      return;
    }
    
    toast.success(`Successfully borrowed "${book.title}"`);
    onClose();
  };

  const handleReserve = () => {
    if (!user) {
      navigate('/login');
      onClose();
      return;
    }
    
    toast.success(`Successfully reserved "${book.title}"`);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{book.title}</DialogTitle>
        </DialogHeader>
        
        <div className="grid md:grid-cols-3 gap-6 mt-4">
          <div className="space-y-4">
            <div className="aspect-[2/3] overflow-hidden rounded-lg bg-muted">
              <img
                src={book.cover_url || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400'}
                alt={book.title}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex justify-center p-4 bg-muted rounded-lg">
              <QRCodeSVG value={`BOOK-${book.isbn}`} size={100} />
            </div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <div>
              <Badge variant={book.available_copies > 0 ? 'default' : 'destructive'} className="mb-2">
                {book.available_copies > 0 ? `${book.available_copies} of ${book.total_copies} Available` : 'Unavailable'}
              </Badge>
              {avgRating !== 'N/A' && (
                <div className="flex items-center gap-2 mt-2">
                  <Star className="h-4 w-4 fill-secondary text-secondary" />
                  <span className="font-semibold">{avgRating}</span>
                  <span className="text-sm text-muted-foreground">({bookReviews.length} reviews)</span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <BookOpen className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Author:</span>
                <span className="font-medium">{author?.name || 'Unknown'}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Published:</span>
                <span className="font-medium">{book.published_year}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Publisher:</span>
                <span className="font-medium">{publisher?.name || 'Unknown'}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Tag className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Category:</span>
                <Badge variant="outline">{category?.name || 'Unknown'}</Badge>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">ISBN:</span>
                <span className="font-mono text-xs">{book.isbn}</span>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-sm text-muted-foreground">
                {book.description || 'No description available.'}
              </p>
            </div>

            {bookReviews.length > 0 && (
              <>
                <Separator />
                <div>
                  <h3 className="font-semibold mb-3">Recent Reviews</h3>
                  <div className="space-y-3 max-h-48 overflow-y-auto">
                    {bookReviews.slice(0, 3).map((review) => (
                      <div key={review.id} className="border rounded-lg p-3 space-y-1">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${
                                i < review.rating ? 'fill-secondary text-secondary' : 'text-muted'
                              }`}
                            />
                          ))}
                        </div>
                        {review.comment && (
                          <p className="text-sm text-muted-foreground">{review.comment}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {!user ? (
              <div className="pt-4">
                <Button onClick={handleBorrow} className="w-full bg-gradient-primary">
                  Login to Borrow or Reserve
                </Button>
              </div>
            ) : user.role === 'reader' && (
              <div className="pt-4 flex gap-3">
                {book.available_copies > 0 ? (
                  <Button onClick={handleBorrow} className="flex-1 bg-gradient-primary">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Borrow Book
                  </Button>
                ) : (
                  <Button onClick={handleReserve} className="flex-1 bg-gradient-primary">
                    <BookMarked className="h-4 w-4 mr-2" />
                    Reserve Book
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
