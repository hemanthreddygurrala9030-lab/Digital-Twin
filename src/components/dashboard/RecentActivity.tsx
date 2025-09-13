
'use client';

import { Activity, Code, Film, MessageCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '../ui/card';

const activities = [
  {
    id: 1,
    description: 'Checked email',
    timestamp: '5 minutes ago',
    category: 'productive',
    icon: <MessageCircle className="h-5 w-5" />,
    color: 'text-green-500',
  },
  {
    id: 2,
    description: 'Scrolled social media feed',
    timestamp: '15 minutes ago',
    category: 'distracting',
    icon: <Activity className="h-5 w-5" />,
    color: 'text-red-500',
  },
  {
    id: 3,
    description: 'Worked on a coding project',
    timestamp: '1 hour ago',
    category: 'productive',
    icon: <Code className="h-5 w-5" />,
    color: 'text-green-500',
  },
  {
    id: 4,
    description: 'Watched a video online',
    timestamp: '2 hours ago',
    category: 'distracting',
    icon: <Film className="h-5 w-5" />,
     color: 'text-red-500',
  },
    {
    id: 5,
    description: 'Read documentation',
    timestamp: '3 hours ago',
    category: 'productive',
    icon: <Code className="h-5 w-5" />,
    color: 'text-green-500',
  },
];

export function RecentActivity() {
  return (
    <div className="space-y-4">
      {activities.map((activity) => (
         <Card key={activity.id} className="hover:bg-muted/80 transition-colors">
          <CardContent className="p-4 flex items-center gap-4">
            <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center bg-muted ${activity.color}`}>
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
