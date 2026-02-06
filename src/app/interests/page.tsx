
"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { User, Settings, Save } from 'lucide-react';

const CATEGORIES = [
  'Arts & Crafts', 'Science & Nature', 'Technology', 'Health & Fitness',
  'Cooking & Culinary', 'Music & Performance', 'Travel & Culture', 'Productivity'
];

export default function InterestsPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState([50]);
  const [timeCommitment, setTimeCommitment] = useState('moderate');

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category) 
        : [...prev, category]
    );
  };

  const handleSave = () => {
    toast({
      title: "Profile Saved!",
      description: "Your interests have been updated. AI recommendations will now reflect these changes.",
    });
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-accent border-2 border-accent">
          <User size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-headline font-bold">Profile & Preferences</h1>
          <p className="text-muted-foreground">Fine-tune your discovery engine settings.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="text-accent" /> Interest Categories
            </CardTitle>
            <CardDescription>
              Select the domains you're curious about. You can select multiple.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CATEGORIES.map(category => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox 
                  id={category} 
                  checked={selectedCategories.includes(category)}
                  onCheckedChange={() => toggleCategory(category)}
                />
                <Label htmlFor={category} className="cursor-pointer">{category}</Label>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle>Difficulty & Intensity</CardTitle>
            <CardDescription>
              How deep do you want to dive into new topics?
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label>Knowledge Level: {difficulty[0] < 30 ? 'Beginner' : difficulty[0] < 70 ? 'Intermediate' : 'Expert'}</Label>
                <span className="text-xs text-muted-foreground">{difficulty[0]}%</span>
              </div>
              <Slider 
                value={difficulty} 
                onValueChange={setDifficulty} 
                max={100} 
                step={1} 
                className="[&>[role=slider]]:bg-accent"
              />
            </div>

            <div className="space-y-4">
              <Label>Preferred Duration / Time Commitment</Label>
              <RadioGroup value={timeCommitment} onValueChange={setTimeCommitment} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-2 border border-border p-4 rounded-lg cursor-pointer hover:bg-muted transition-colors">
                  <RadioGroupItem value="casual" id="casual" />
                  <Label htmlFor="casual" className="cursor-pointer">
                    <div className="font-bold">Bite-sized</div>
                    <div className="text-xs text-muted-foreground">5-15 mins daily</div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border border-border p-4 rounded-lg cursor-pointer hover:bg-muted transition-colors">
                  <RadioGroupItem value="moderate" id="moderate" />
                  <Label htmlFor="moderate" className="cursor-pointer">
                    <div className="font-bold">Focused</div>
                    <div className="text-xs text-muted-foreground">1-2 hours weekly</div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border border-border p-4 rounded-lg cursor-pointer hover:bg-muted transition-colors">
                  <RadioGroupItem value="deep" id="deep" />
                  <Label htmlFor="deep" className="cursor-pointer">
                    <div className="font-bold">Immersion</div>
                    <div className="text-xs text-muted-foreground">Deep dive courses</div>
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-4">
          <Button variant="outline" size="lg">Reset Defaults</Button>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-white flex items-center gap-2" onClick={handleSave}>
            <Save size={18} /> Save Preferences
          </Button>
        </div>
      </div>
    </div>
  );
}
