
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Clock, Users } from 'lucide-react';

const COURSES = [
  {
    id: 'c1',
    title: 'The Art of Ceramic Alchemy',
    instructor: 'Master Elena Kael',
    rating: 4.9,
    reviews: 128,
    price: '$89',
    duration: '6 Weeks',
    students: '1.2k',
    img: PlaceHolderImages.find(img => img.id === 'course-pottery')?.imageUrl,
    category: 'Crafts'
  },
  {
    id: 'c2',
    title: 'Functional Reactivity in Design',
    instructor: 'Dr. Marcus Thorne',
    rating: 4.8,
    reviews: 350,
    price: '$120',
    duration: '8 Weeks',
    students: '4.5k',
    img: PlaceHolderImages.find(img => img.id === 'course-coding')?.imageUrl,
    category: 'Tech'
  },
  {
    id: 'c3',
    title: 'Cosmic Narratives: Astrophysics',
    instructor: 'Prof. Sarah Vance',
    rating: 5.0,
    reviews: 95,
    price: '$free',
    duration: '4 Weeks',
    students: '800',
    img: PlaceHolderImages.find(img => img.id === 'course-astronomy')?.imageUrl,
    category: 'Science'
  }
];

export default function CoursesPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">Course Catalog</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Deepen your discovery with structured learning paths from world-class instructors.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {COURSES.map((course) => (
          <Link key={course.id} href={`/courses/${course.id}`}>
            <Card className="h-full border-border hover:border-accent/50 transition-all overflow-hidden flex flex-col">
              <div className="relative h-48">
                <Image
                  src={course.img || ''}
                  alt={course.title}
                  fill
                  className="object-cover"
                />
                <Badge className="absolute top-4 left-4 bg-primary text-white border-none">{course.category}</Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-xl font-headline group-hover:text-accent transition-colors">
                  {course.title}
                </CardTitle>
                <p className="text-sm text-muted-foreground">with {course.instructor}</p>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex items-center gap-1 text-accent mb-4">
                  <Star size={16} fill="currentColor" />
                  <span className="font-bold">{course.rating}</span>
                  <span className="text-muted-foreground text-xs ml-1">({course.reviews} reviews)</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock size={14} /> {course.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={14} /> {course.students} students
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t border-border pt-4 flex justify-between items-center bg-muted/30">
                <span className="font-bold text-xl">{course.price}</span>
                <button className="text-accent font-semibold hover:underline">Learn More</button>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
