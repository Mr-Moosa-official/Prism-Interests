
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';
import { ArrowRight, Sparkles, TrendingUp, Trophy } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-main');
  
  const trendingProjects = [
    {
      id: 'p1',
      title: 'Solitude in Pottery',
      category: 'Arts & Crafts',
      likes: '2.4k',
      img: PlaceHolderImages.find(img => img.id === 'project-art')?.imageUrl,
      description: 'Discover the meditative power of shaping clay and finding peace in hand-crafted vessels.'
    },
    {
      id: 'p2',
      title: 'Permaculture Revolution',
      category: 'Sustainability',
      likes: '1.8k',
      img: PlaceHolderImages.find(img => img.id === 'project-garden')?.imageUrl,
      description: 'Transform your small urban space into a thriving, self-sustaining ecosystem.'
    },
    {
      id: 'p3',
      title: 'Neural Networks 101',
      category: 'Technology',
      likes: '3.1k',
      img: PlaceHolderImages.find(img => img.id === 'course-coding')?.imageUrl,
      description: 'An approachable journey into the fundamental architecture of modern intelligence.'
    }
  ];

  return (
    <div className="flex flex-col gap-16 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <Image
          src={heroImg?.imageUrl || ''}
          alt="Prism Interests Hero"
          fill
          priority
          className="object-cover opacity-40"
          data-ai-hint="abstract purple"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        <div className="relative z-10 container mx-auto px-4 text-center max-w-3xl animate-fade-in">
          <Badge className="mb-6 py-1 px-3 bg-accent text-accent-foreground hover:bg-accent/90">New: AI Discovery V2</Badge>
          <h1 className="text-5xl md:text-7xl font-headline font-bold mb-6 leading-tight">
            Discover What <span className="text-accent">Truly</span> Ignites You.
          </h1>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed font-body">
            Go beyond the algorithm. Prism Interests uses curated AI to connect you with experiences and hobbies you never knew you needed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/recommendations">
              <button className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-bold rounded-full hover:shadow-[0_0_30px_rgba(75,0,130,0.6)] transition-all flex items-center justify-center gap-2 text-lg">
                Get Personalized Results <Sparkles size={20} />
              </button>
            </Link>
            <Link href="/courses">
              <button className="w-full sm:w-auto px-8 py-4 bg-card border border-border text-foreground font-bold rounded-full hover:bg-muted transition-all flex items-center justify-center gap-2 text-lg">
                Browse Courses <ArrowRight size={20} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Projects */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-headline font-bold mb-2 flex items-center gap-2">
              <TrendingUp className="text-accent" /> Trending Explorations
            </h2>
            <p className="text-muted-foreground">What our community is buzzing about right now.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trendingProjects.map((project) => (
            <Card key={project.id} className="overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all border-border/50 group">
              <div className="relative h-48">
                <Image
                  src={project.img || ''}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <Badge className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white border-none">
                  {project.category}
                </Badge>
              </div>
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-xl font-headline">{project.title}</CardTitle>
                  <div className="flex items-center gap-1 text-sm text-accent">
                    <Trophy size={14} /> {project.likes}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {project.description}
                </p>
              </CardHeader>
              <CardContent>
                <button className="w-full py-2 bg-muted hover:bg-accent hover:text-accent-foreground text-foreground rounded-md text-sm font-semibold transition-colors">
                  View Project Details
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Why Gemeni/AI Section */}
      <section className="bg-card py-20 border-y border-border">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-headline font-bold mb-6">Built with the Intelligence of Discovery</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Prism Interests isn't just another recommender. We leverage cutting-edge generative AI models that understand semantic context, not just keywords. This allows us to find "surprising avenues"—interests you didn't even know were related to your passions.
            </p>
            <ul className="space-y-4">
              {[
                "Deep Semantic Understanding of Passions",
                "Continuous Refinement via Feedback Loops",
                "Bias-Free Exploration of New Domains",
                "Hyper-Personalized Learning Pathways"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 font-medium">
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                    <Sparkles size={14} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
             <Image 
               src="https://picsum.photos/seed/ai-viz/800/600" 
               alt="AI visualization" 
               fill 
               className="object-cover"
               data-ai-hint="ai brain"
             />
             <div className="absolute inset-0 bg-primary/20" />
          </div>
        </div>
      </section>
    </div>
  );
}
