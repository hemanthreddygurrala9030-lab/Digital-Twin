
'use client';

import Link from 'next/link';
import {
  Activity,
  Home,
  LogOut,
  Menu,
  Package2,
  Target,
  User,
  Zap,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Chatbot from '@/components/dashboard/Chatbot';
import { DailyGoalTracker } from '@/components/dashboard/DailyGoalTracker';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { LogActivityForm } from '@/components/dashboard/LogActivityForm';

export default function DashboardPage() {
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <Package2 className="h-6 w-6" />
              <span className="">Digital Balance</span>
            </Link>
          </div>
          <div className="flex-1">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              <Link
                href="#"
                className="flex items-center gap-3 rounded-lg bg-muted px-3 py-2 text-primary transition-all hover:text-primary"
              >
                <Home className="h-4 w-4" />
                Dashboard
              </Link>
              <Link
                href="#goals"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <Target className="h-4 w-4" />
                Daily Goals
              </Link>
              <Link
                href="#activity"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <Activity className="h-4 w-4" />
                Recent Activity
              </Link>
              <Link
                href="#insights"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <Zap className="h-4 w-4" />
                Personalized Insights
              </Link>
            </nav>
          </div>
          <div className="mt-auto p-4">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              <Link
                  href="#"
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                >
                  <User className="h-4 w-4" />
                  Profile
                </Link>
                <Link
                  href="/"
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </Link>
            </nav>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
              <nav className="grid gap-2 text-lg font-medium">
                <Link
                  href="#"
                  className="flex items-center gap-2 text-lg font-semibold mb-4"
                >
                  <Package2 className="h-6 w-6" />
                  <span className="sr-only">Digital Balance</span>
                </Link>
                <Link
                  href="#"
                  className="mx-[-0.65rem] flex items-center gap-4 rounded-xl bg-muted px-3 py-2 text-foreground hover:text-foreground"
                >
                  <Home className="h-5 w-5" />
                  Dashboard
                </Link>
                 <Link
                  href="#goals"
                  className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground"
                >
                  <Target className="h-5 w-5" />
                  Daily Goals
                </Link>
                <Link
                  href="#activity"
                  className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground"
                >
                  <Activity className="h-5 w-5" />
                  Recent Activity
                </Link>
                <Link
                  href="#insights"
                  className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground"
                >
                  <Zap className="h-5 w-5" />
                   Personalized Insights
                </Link>
              </nav>
              <div className="mt-auto">
              <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              <Link
                  href="#"
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                >
                  <User className="h-4 w-4" />
                  Profile
                </Link>
                <Link
                  href="/"
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </Link>
            </nav>
              </div>
            </SheetContent>
          </Sheet>
          <div className="w-full flex-1 flex items-center justify-between">
             <h1 className="text-xl font-bold tracking-tight">Your Dashboard</h1>
             <LogActivityForm />
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 overflow-auto">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
            <Card id="goals">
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
            <Card id="activity">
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
          </div>
          <Card id="insights" className="mt-6">
            <CardHeader>
              <CardTitle>Personalized Insights</CardTitle>
              <CardDescription>
                AI-generated recommendations to improve your digital
                well-being.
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
        </main>
        <Chatbot />
      </div>
    </div>
  );
}
