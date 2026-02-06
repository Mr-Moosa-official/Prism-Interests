
import { MessageSquare, Star, Quote } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const REVIEWS = [
  {
    id: 'r1',
    name: 'Julianne Rhett',
    role: 'Aspiring Astronomer',
    rating: 5,
    comment: 'Prism Interests completely changed how I spend my weekends. It suggested an astrophysics course that was so accessible, I am now considering a career change!',
    date: 'March 12, 2024'
  },
  {
    id: 'r2',
    name: 'David Chen',
    role: 'Creative Designer',
    rating: 4,
    comment: 'The AI feedback loop is actually impressive. I rated a few suggestions poorly and within a week, my flow was filled with high-intensity tech challenges that actually interest me.',
    date: 'April 05, 2024'
  },
  {
    id: 'r3',
    name: 'Sarah Montgomery',
    role: 'Hobbyist Gardener',
    rating: 5,
    comment: 'The pottery course catalog is world-class. Found a masterclass here that was significantly cheaper than other platforms but with double the depth.',
    date: 'May 20, 2024'
  },
  {
    id: 'r4',
    name: 'Liam Pierce',
    role: 'Software Engineer',
    rating: 5,
    comment: 'Surprising discoveries every morning. The deep purple and amber interface is so calming yet energizing. A masterpiece of design and function.',
    date: 'June 01, 2024'
  }
];

export default function ReviewsPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="text-center mb-20">
        <h1 className="text-5xl font-headline font-bold mb-6">Community Voices</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Hear from the thousands of explorers finding their passions on Prism Interests.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {REVIEWS.map((review) => (
          <Card key={review.id} className="bg-card border-border hover:border-primary/50 transition-all relative overflow-hidden p-4">
            <Quote className="absolute top-4 right-4 text-accent opacity-10" size={80} />
            <CardHeader className="flex flex-row items-center gap-4">
              <Avatar className="w-14 h-14 border-2 border-accent">
                <AvatarImage src={`https://picsum.photos/seed/${review.id}/100/100`} />
                <AvatarFallback>{review.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-xl font-bold">{review.name}</h3>
                <p className="text-sm text-muted-foreground">{review.role}</p>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex text-accent mb-4">
                {Array(review.rating).fill(0).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-lg italic leading-relaxed text-foreground/90 mb-4">
                "{review.comment}"
              </p>
              <p className="text-xs text-muted-foreground text-right">{review.date}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-20 bg-primary/10 rounded-3xl p-12 text-center border border-primary/20">
        <h2 className="text-3xl font-headline font-bold mb-4">Share Your Discovery</h2>
        <p className="text-muted-foreground mb-8">Your feedback fuels the engine of discovery for everyone.</p>
        <button className="px-10 py-4 bg-accent text-accent-foreground font-bold rounded-full hover:shadow-[0_0_20px_rgba(255,191,0,0.4)] transition-all">
          Write a Review
        </button>
      </div>
    </div>
  );
}
