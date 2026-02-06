
import Image from 'next/image';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Star, CheckCircle2, Award, Calendar, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  // Mocking detailed data based on params.id
  const course = {
    title: 'The Art of Ceramic Alchemy',
    instructor: 'Master Elena Kael',
    instructorBio: 'Elena is a third-generation potter with over 20 years of experience in high-fire stoneware and crystalline glazes. Her work has been featured in the Met and various global galleries.',
    instructorImg: PlaceHolderImages.find(img => img.id === 'prof-1')?.imageUrl,
    description: 'Unlock the secret language of clay. In this intensive course, we move beyond simple vessel making to explore the transformative chemistry of glazes and the meditative philosophy of hand-building.',
    syllabus: [
      { week: 1, title: 'Foundations & The Soul of Clay', desc: 'Understanding material science and history.' },
      { week: 2, title: 'Centering: A Meditative Approach', desc: 'Technical mastery of the wheel.' },
      { week: 3, title: 'Symmetry and its Discontents', desc: 'Advanced shaping and purposeful distortion.' },
      { week: 4, title: 'The Alchemy of Fire', desc: 'Kiln atmospheres and firing techniques.' }
    ],
    reviews: [
      { author: 'Jane D.', rating: 5, comment: 'Transformed my hobby into a true passion. Elena is incredible.' },
      { author: 'Mark S.', rating: 4, comment: 'Very deep dive, exactly what I was looking for. A bit fast-paced for absolute beginners.' }
    ]
  };

  return (
    <div className="pb-20">
      <div className="bg-card py-16 border-b border-border">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="bg-accent text-accent-foreground mb-4">Bestseller</Badge>
            <h1 className="text-4xl md:text-5xl font-headline font-bold mb-6">{course.title}</h1>
            <p className="text-xl text-muted-foreground mb-8">{course.description}</p>
            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center gap-1 text-accent">
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <span className="font-bold text-foreground ml-2">4.9</span>
              </div>
              <div className="text-muted-foreground border-l border-border pl-6">
                1,240 students enrolled
              </div>
            </div>
            <div className="flex gap-4">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/80 font-bold px-8">Register Now</Button>
              <Button size="lg" variant="outline">Wishlist</Button>
            </div>
          </div>
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-primary/20">
            <Image 
              src={PlaceHolderImages.find(img => img.id === 'course-pottery')?.imageUrl || ''} 
              alt="Course Hero" 
              fill 
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <Tabs defaultValue="syllabus" className="w-full">
              <TabsList className="w-full justify-start bg-transparent border-b border-border rounded-none h-12 p-0">
                <TabsTrigger value="syllabus" className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:bg-transparent px-8 h-full">Syllabus</TabsTrigger>
                <TabsTrigger value="instructor" className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:bg-transparent px-8 h-full">Instructor</TabsTrigger>
                <TabsTrigger value="reviews" className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:bg-transparent px-8 h-full">Reviews</TabsTrigger>
              </TabsList>
              
              <TabsContent value="syllabus" className="pt-8">
                <h3 className="text-2xl font-headline font-bold mb-6">What you'll learn</h3>
                <div className="space-y-4">
                  {course.syllabus.map((item) => (
                    <div key={item.week} className="flex gap-4 p-4 rounded-xl border border-border bg-card/50 hover:bg-card transition-colors">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        W{item.week}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">{item.title}</h4>
                        <p className="text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="instructor" className="pt-8">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="relative w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0">
                    <Image src={course.instructorImg || ''} alt={course.instructor} fill className="object-cover" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-headline font-bold mb-2">{course.instructor}</h3>
                    <p className="text-muted-foreground leading-relaxed italic mb-4">Potter & Materials Scientist</p>
                    <p className="text-muted-foreground leading-relaxed">{course.instructorBio}</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="pt-8">
                <div className="space-y-6">
                  {course.reviews.map((rev, i) => (
                    <div key={i} className="p-6 rounded-xl border border-border bg-card">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex text-accent">
                          {Array(rev.rating).fill(0).map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
                        </div>
                        <span className="font-bold text-sm">{rev.author}</span>
                      </div>
                      <p className="text-muted-foreground">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="space-y-6">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle>Course Features</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { icon: Award, text: 'Certificate of completion' },
                  { icon: CheckCircle2, text: 'Lifetime access' },
                  { icon: Calendar, text: 'Weekly live sessions' },
                  { icon: ChevronRight, text: 'Join 1.2k other students' }
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <f.icon size={18} className="text-accent" />
                    {f.text}
                  </div>
                ))}
              </CardContent>
              <div className="p-6 pt-0">
                <Button className="w-full bg-primary text-white hover:bg-primary/90">Enroll Today</Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
