
"use client";

import { useState, useEffect } from 'react';
import { generateRecommendations } from '@/ai/flows/generate-recommendations';
import { refineRecommendationsWithFeedback } from '@/ai/flows/refine-recommendations-with-feedback';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from '@/hooks/use-toast';
import { Sparkles, Heart, Star, Send, ThumbsUp, ThumbsDown, RefreshCw } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

export default function RecommendationsPage() {
  const [recs, setRecs] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedbackId, setFeedbackId] = useState<string | null>(null);
  const [comment, setComment] = useState('');

  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      const result = await generateRecommendations({
        interests: ['Sustainable Living', 'Ancient Architecture', 'Modern Poetry', 'Astrophysics'],
        numRecommendations: 4
      });
      setRecs(result.recommendations);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error generating recommendations',
        description: 'Please try again in a few moments.'
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const handleFeedback = async (id: string, rating: number) => {
    try {
      await refineRecommendationsWithFeedback({
        userId: 'user_123',
        recommendationId: id,
        rating,
        comment: comment || undefined
      });
      toast({
        title: "Feedback Received",
        description: "Your feedback helps us refine your future discoveries.",
      });
      setFeedbackId(null);
      setComment('');
    } catch (error) {
      // Handle error
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-headline font-bold mb-2 flex items-center gap-3">
            <Sparkles className="text-accent" /> Your Curated Flow
          </h1>
          <p className="text-muted-foreground">Unique experiences tailored to your profile.</p>
        </div>
        <Button onClick={fetchRecommendations} disabled={loading} className="rounded-full bg-accent text-accent-foreground hover:bg-accent/80 font-bold px-6">
          <RefreshCw size={18} className={loading ? 'animate-spin mr-2' : 'mr-2'} />
          Refresh Discovery
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {loading ? (
          Array(4).fill(0).map((_, i) => (
            <Card key={i} className="border-border">
              <CardHeader>
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-20 w-full" />
              </CardContent>
              <CardFooter>
                <Skeleton className="h-10 w-full" />
              </CardFooter>
            </Card>
          ))
        ) : (
          recs.map((rec, index) => {
            const id = `rec_${index}`;
            return (
              <Card key={id} className="border-border bg-card/50 hover:bg-card transition-colors flex flex-col group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-full -mr-12 -mt-12 transition-all group-hover:scale-150 group-hover:bg-primary/20" />
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <Badge variant="outline" className="border-accent text-accent mb-2">Discovery Item</Badge>
                    <button className="text-muted-foreground hover:text-red-500 transition-colors">
                      <Heart size={20} />
                    </button>
                  </div>
                  <CardTitle className="text-2xl font-headline leading-tight">{rec}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-muted-foreground leading-relaxed">
                    Based on your interest in eclectic subjects, we thought this unique exploration into "{rec}" might provide a surprising new perspective.
                  </p>
                  
                  {feedbackId === id && (
                    <div className="mt-6 p-4 bg-muted rounded-lg animate-in fade-in slide-in-from-top-4">
                      <Label className="mb-2 block">Tell us more</Label>
                      <Textarea 
                        placeholder="What did you think of this suggestion?" 
                        className="mb-3"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                      />
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleFeedback(id, 5)}>Submit Feedback</Button>
                        <Button variant="ghost" size="sm" onClick={() => setFeedbackId(null)}>Cancel</Button>
                      </div>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex gap-2 border-t border-border pt-4 mt-auto">
                  <Button variant="outline" size="sm" className="flex-1 gap-2" onClick={() => setFeedbackId(id)}>
                    <ThumbsUp size={14} /> Refine
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 gap-2" onClick={() => handleFeedback(id, 1)}>
                    <ThumbsDown size={14} /> Irrelevant
                  </Button>
                </CardFooter>
              </Card>
            );
          })
        )}
      </div>

      {!loading && recs.length === 0 && (
        <div className="text-center py-20">
          <p className="text-muted-foreground">No recommendations found. Try adjusting your interests.</p>
        </div>
      )}
    </div>
  );
}
