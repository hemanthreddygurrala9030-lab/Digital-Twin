
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { DailyGoalTracker } from '@/components/dashboard/DailyGoalTracker';
import { RecentActivity, Activity } from '@/components/dashboard/RecentActivity';
import { TimeAllocationChart } from '@/components/landing/TimeAllocationChart';
import { WeeklyTrendsChart } from '@/components/landing/WeeklyTrendsChart';
import { useEffect, useState } from 'react';
import { generatePersonalizedInsights, GeneratePersonalizedInsightsOutput } from '@/ai/flows/generate-personalized-insights';
import { Skeleton } from '@/components/ui/skeleton';

type DashboardContentProps = {
  activeView: 'dashboard' | 'goals' | 'activity' | 'insights' | 'profile';
  activities: Activity[];
};

export function DashboardContent({ activeView, activities }: DashboardContentProps) {
  const [insights, setInsights] = useState<GeneratePersonalizedInsightsOutput | null>(null);
  const [loadingInsights, setLoadingInsights] = useState(false);

  useEffect(() => {
    if (activeView === 'insights') {
      const fetchInsights = async () => {
        setLoadingInsights(true);
        try {
          const digitalHabitsData = JSON.stringify(activities);
          const result = await generatePersonalizedInsights({ digitalHabitsData });
          setInsights(result);
        } catch (error) {
          console.error('Error fetching insights:', error);
          setInsights({ insights: 'Could not load insights at the moment. Please try again later.' });
        } finally {
          setLoadingInsights(false);
        }
      };
      fetchInsights();
    }
  }, [activeView, activities]);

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
            <RecentActivity activities={activities} />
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
            {loadingInsights ? (
               <div className="space-y-2">
                <Skeleton className="h-4 w-[90%]" />
                <Skeleton className="h-4 w-[80%]" />
                <Skeleton className="h-4 w-[85%]" />
              </div>
            ) : (
              <p className="text-foreground/80">
                {insights?.insights}
              </p>
            )}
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
