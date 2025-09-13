
'use client';

import { Progress } from '@/components/ui/progress';

const goals = [
  {
    name: 'Limit Social Media',
    current: 45,
    goal: 60,
    unit: 'min',
    description: 'Keep social media usage under 1 hour.',
  },
  {
    name: 'Productive Work',
    current: 180,
    goal: 240,
    unit: 'min',
    description: 'Aim for at least 4 hours of focused work.',
  },
  {
    name: 'Mindful Breaks',
    current: 3,
    goal: 5,
    unit: 'breaks',
    description: 'Take 5 short breaks away from the screen.',
  },
];

export function DailyGoalTracker() {
  return (
    <div className="space-y-6">
      {goals.map((goal) => {
        const percentage = (goal.current / goal.goal) * 100;
        return (
          <div key={goal.name}>
            <div className="flex justify-between items-end mb-1">
              <h4 className="font-semibold">{goal.name}</h4>
              <p className="text-sm text-muted-foreground">
                {goal.current} / {goal.goal} {goal.unit}
              </p>
            </div>
            <Progress value={percentage} aria-label={`${goal.name} progress`} />
            <p className="text-xs text-muted-foreground mt-1.5">{goal.description}</p>
          </div>
        );
      })}
    </div>
  );
}
