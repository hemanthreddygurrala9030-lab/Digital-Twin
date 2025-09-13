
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
    <div className="space-y-8">
      {goals.map((goal) => {
        const percentage = Math.min((goal.current / goal.goal) * 100, 100);
        return (
          <div key={goal.name}>
            <div className="flex justify-between items-end mb-2">
              <div>
                <h4 className="font-semibold text-lg">{goal.name}</h4>
                <p className="text-sm text-muted-foreground">{goal.description}</p>
              </div>
              <p className="text-lg font-semibold text-primary">
                {goal.current} / {goal.goal} <span className="text-sm text-muted-foreground">{goal.unit}</span>
              </p>
            </div>
            <Progress value={percentage} aria-label={`${goal.name} progress`} />
          </div>
        );
      })}
    </div>
  );
}
