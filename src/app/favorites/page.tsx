
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Heart, Trash2, Share2, Archive } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([
    { id: '1', title: 'Japanese Ink Wash Painting', category: 'Arts', added: '2 days ago' },
    { id: '2', title: 'The Quantum Mechanics of Photosynthesis', category: 'Science', added: '5 days ago' },
    { id: '3', title: 'Urban Foraging in Modern Cities', category: 'Culture', added: '1 week ago' }
  ]);

  const removeFavorite = (id: string) => {
    setFavorites(prev => prev.filter(f => f.id !== id));
    toast({
      title: "Item Removed",
      description: "Favorite has been deleted from your library.",
    });
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl font-headline font-bold mb-2">My Library</h1>
          <p className="text-muted-foreground">Your collection of saved sparks and discoveries.</p>
        </div>
        <Badge variant="outline" className="px-4 py-1 text-accent border-accent">{favorites.length} Saved Items</Badge>
      </div>

      <div className="space-y-4">
        {favorites.length > 0 ? (
          favorites.map((fav) => (
            <Card key={fav.id} className="border-border bg-card/50 hover:bg-card transition-all group">
              <CardHeader className="flex flex-row items-center justify-between p-6">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <CardTitle className="text-xl font-headline">{fav.title}</CardTitle>
                    <Badge variant="secondary" className="bg-primary/20 text-primary-foreground border-none text-[10px]">{fav.category}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">Added {fav.added}</p>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="icon" className="hover:text-accent">
                    <Share2 size={18} />
                  </Button>
                  <Button variant="ghost" size="icon" className="hover:text-primary">
                    <Archive size={18} />
                  </Button>
                  <Button variant="ghost" size="icon" className="hover:text-red-500" onClick={() => removeFavorite(fav.id)}>
                    <Trash2 size={18} />
                  </Button>
                </div>
              </CardHeader>
            </Card>
          ))
        ) : (
          <div className="text-center py-20 border-2 border-dashed border-border rounded-3xl">
            <Heart size={48} className="mx-auto mb-4 text-muted-foreground opacity-20" />
            <p className="text-muted-foreground">Your library is empty. Start discovering new interests!</p>
          </div>
        )}
      </div>
    </div>
  );
}
