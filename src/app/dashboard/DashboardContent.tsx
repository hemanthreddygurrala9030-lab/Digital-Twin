
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { DailyGoalTracker } from '@/components/dashboard/DailyGoalTracker';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { TimeAllocationChart } from '@/components/landing/TimeAllocationChart';
import { WeeklyTrendsChart } from '@/components/landing/WeeklyTrendsChart';

type DashboardContentProps = {
  activeView: 'dashboard' | 'goals' | 'activity' | 'insights' | 'profile';
};

export function DashboardContent({ activeView }: DashboardContentProps) {
  switch (activeView) {
    case 'dashboard':
      return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Time Allocation</CardTitle>
                <CardDescription>Breakdown of your digital activities.</CardDescription>
              </CardHeader>
              <CardContent>
                <TimeAllocationChart />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Weekly Trends</CardTitle>
                <CardDescription>Productive vs. distracting hours by day.</CardDescription>
              </CardHeader>
              <CardContent>
                <WeeklyTrendsChart />
              </CardContent>
            </Card>
        </div>
      );
    case 'goals':
      return (
        <Card>
          <CardHeader>
            <CardTitle>Daily Goal Tracker</CardTitle>
            <CardDescription>
              Your progress towards a balanced digital life.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DailyGoalTracker />
          </CardContent>
        </Card>
      );
    case 'activity':
      return (
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              A log of your recent digital interactions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RecentActivity />
          </CardContent>
        </Card>
      );
    case 'insights':
      return (
        <Card>
          <CardHeader>
            <CardTitle>Personalized Insights</CardTitle>
            <CardDescription>
              AI-generated recommendations to improve your digital well-being.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/80">
              Based on your activity, we've noticed you spend a significant
              amount of time on social media during work hours. Consider
              scheduling specific 'social media breaks' to avoid context
              switching and improve focus. Setting app timers on your phone
              could also help you be more mindful of your usage.
            </p>
          </CardContent>
        </Card>
      );
    case 'profile':
       return (
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>
              Manage your account details and preferences.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>Profile management features will be available here soon.</p>
          </CardContent>
        </Card>
      );
    default:
      return <p>Select a view from the sidebar.</p>;
  }
}
