
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, PlusCircle } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { categorizeActivity } from '@/ai/flows/categorize-digital-activities';
import { useToast } from '@/hooks/use-toast';
import { Activity } from './RecentActivity';

type LogActivityFormProps = {
  onAddActivity: (activity: Omit<Activity, 'id' | 'timestamp' | 'icon'>) => void;
};

export function LogActivityForm({ onAddActivity }: LogActivityFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('');
  const [category, setCategory] = useState<'productive' | 'distracting' | 'neutral' | ''>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !duration) return;

    setIsProcessing(true);
    let activityCategory = category;

    try {
      // If category is not set or neutral, let AI decide
      if (!category || category === 'neutral') {
        const result = await categorizeActivity({ activityDescription: description });
        activityCategory = result.category;
        toast({
          title: 'Activity Auto-Categorized',
          description: `"${description}" was categorized as ${result.category}. Reason: ${result.reason}`,
        });
      }
      
      onAddActivity({
        description,
        category: activityCategory as 'productive' | 'distracting',
      });

      // Reset form and close dialog
      setDescription('');
      setDuration('');
      setCategory('');
      setIsOpen(false);

    } catch (error) {
      console.error("Failed to categorize activity:", error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not categorize the activity. Please try again.',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2" />
          Log New Activity
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Log a New Activity</DialogTitle>
            <DialogDescription>
              Add a digital activity you've recently completed to track your habits.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right">
                Description
              </Label>
              <Input
                id="description"
                placeholder="e.g., Read documentation"
                className="col-span-3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="duration" className="text-right">
                Duration
              </Label>
              <Input
                id="duration"
                type="number"
                placeholder="in minutes"
                className="col-span-3"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">
                Category
              </Label>
              <Select onValueChange={(value: 'productive' | 'distracting' | 'neutral') => setCategory(value)} value={category}>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Let AI decide..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="neutral">Let AI decide</SelectItem>
                  <SelectItem value="productive">Productive</SelectItem>
                  <SelectItem value="distracting">Distracting</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isProcessing}>
              {isProcessing && <Loader2 className="mr-2 animate-spin" />}
              Save Activity
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
