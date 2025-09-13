
'use client';

import { Activity as ActivityIcon, Code, Film, MessageCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '../ui/card';

export type Activity = {
  id: number;
  description: string;
  timestamp: string;
  category: 'productive' | 'distracting';
  icon: React.ReactNode;
};

type RecentActivityProps = {
  activities: Activity[];
}

export function RecentActivity({ activities }: RecentActivityProps) {
  return (
    <div className="space-y-4">
      {activities.map((activity) => (
         <Card key={activity.id} className="hover:bg-muted/80 transition-colors">
          <CardContent className="p-4 flex items-center gap-4">
            <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center bg-muted ${activity.category === 'productive' ? 'text-primary' : 'text-destructive'}`}>
              {activity.icon}
            </div>
            <div className="flex-grow">
              <p className="font-medium">{activity.description}</p>
              <p className="text-sm text-muted-foreground">{activity.timestamp}</p>
            </div>
            <Badge variant={activity.category === 'productive' ? 'secondary' : 'destructive'} className="capitalize">
              {activity.category}
            </Badge>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
