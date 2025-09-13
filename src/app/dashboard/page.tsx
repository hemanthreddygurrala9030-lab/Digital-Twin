
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, LogOut } from 'lucide-react';
import Link from 'next/link';
import { TimeAllocationChart } from '@/components/landing/TimeAllocationChart';
import { WeeklyTrendsChart } from '@/components/landing/WeeklyTrendsChart';

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-muted/40">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Shield className="h-6 w-6 text-primary" />
            <span className="font-bold">Digital Balance</span>
          </Link>
          <div className="flex flex-1 items-center justify-end space-x-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="container">
          <h1 className="text-3xl font-bold tracking-tight mb-6">Your Dashboard</h1>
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
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Personalized Insights</CardTitle>
              <CardDescription>AI-generated recommendations to improve your digital well-being.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80">
                Based on your activity, we've noticed you spend a significant amount of time on social media during work hours. Consider scheduling specific 'social media breaks' to avoid context switching and improve focus. Setting app timers on your phone could also help you be more mindful of your usage.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
