
'use client';

import Link from 'next/link';
import {
  Activity as ActivityIcon,
  Home,
  LogOut,
  Menu,
  Package2,
  Target,
  User,
  Zap,
} from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Chatbot from '@/components/dashboard/Chatbot';
import { LogActivityForm } from '@/components/dashboard/LogActivityForm';
import { DashboardContent } from '@/app/dashboard/DashboardContent';
import { cn } from '@/lib/utils';
import { Activity } from '@/components/dashboard/RecentActivity';
import { Code, Film, MessageCircle } from 'lucide-react';

type View = 'dashboard' | 'goals' | 'activity' | 'insights' | 'profile';

const initialActivities: Activity[] = [
  {
    id: 1,
    description: 'Checked email',
    timestamp: '5 minutes ago',
    category: 'productive',
    icon: <MessageCircle className="h-5 w-5" />,
  },
  {
    id: 2,
    description: 'Scrolled social media feed',
    timestamp: '15 minutes ago',
    category: 'distracting',
    icon: <ActivityIcon className="h-5 w-5" />,
  },
  {
    id: 3,
    description: 'Worked on a coding project',
    timestamp: '1 hour ago',
    category: 'productive',
    icon: <Code className="h-5 w-5" />,
  },
  {
    id: 4,
    description: 'Watched a video online',
    timestamp: '2 hours ago',
    category: 'distracting',
    icon: <Film className="h-5 w-5" />,
  },
    {
    id: 5,
    description: 'Read documentation',
    timestamp: '3 hours ago',
    category: 'productive',
    icon: <Code className="h-5 w-5" />,
  },
];


export default function DashboardPage() {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [activities, setActivities] = useState<Activity[]>(initialActivities);

  const handleAddActivity = (activity: Omit<Activity, 'id' | 'timestamp' | 'icon'>) => {
    const newActivity: Activity = {
      ...activity,
      id: Date.now(),
      timestamp: 'Just now',
      icon: <ActivityIcon className="h-5 w-5" />,
    };
    setActivities(prev => [newActivity, ...prev]);
  }

  const handleLinkClick = (view: View) => {
    setActiveView(view);
    setIsSheetOpen(false); // Close mobile sheet on navigation
  };

  const navLinks = (
    <>
      <Link
        href="#"
        onClick={() => handleLinkClick('dashboard')}
        className={cn(
          'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
          activeView === 'dashboard' && 'bg-primary/10 text-primary'
        )}
      >
        <Home className="h-4 w-4" />
        Dashboard
      </Link>
      <Link
        href="#"
        onClick={() => handleLinkClick('goals')}
        className={cn(
          'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
          activeView === 'goals' && 'bg-primary/10 text-primary'
        )}
      >
        <Target className="h-4 w-4" />
        Daily Goals
      </Link>
      <Link
        href="#"
        onClick={() => handleLinkClick('activity')}
        className={cn(
          'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
          activeView === 'activity' && 'bg-primary/10 text-primary'
        )}
      >
        <ActivityIcon className="h-4 w-4" />
        Recent Activity
      </Link>
      <Link
        href="#"
        onClick={() => handleLinkClick('insights')}
        className={cn(
          'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
          activeView === 'insights' && 'bg-primary/10 text-primary'
        )}
      >
        <Zap className="h-4 w-4" />
        Personalized Insights
      </Link>
    </>
  );

  const mobileNavLinks = (
    <>
      <Link
        href="#"
        onClick={() => handleLinkClick('dashboard')}
        className={cn(
          'mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground',
          activeView === 'dashboard' && 'bg-muted text-foreground'
        )}
      >
        <Home className="h-5 w-5" />
        Dashboard
      </Link>
      <Link
        href="#"
        onClick={() => handleLinkClick('goals')}
        className={cn(
          'mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground',
          activeView === 'goals' && 'bg-muted text-foreground'
        )}
      >
        <Target className="h-5 w-5" />
        Daily Goals
      </Link>
      <Link
        href="#"
        onClick={() => handleLinkClick('activity')}
        className={cn(
          'mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground',
          activeView === 'activity' && 'bg-muted text-foreground'
        )}
      >
        <ActivityIcon className="h-5 w-5" />
        Recent Activity
      </Link>
      <Link
        href="#"
        onClick={() => handleLinkClick('insights')}
        className={cn(
          'mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground',
          activeView === 'insights' && 'bg-muted text-foreground'
        )}
      >
        <Zap className="h-5 w-5" />
        Personalized Insights
      </Link>
    </>
  );

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-card md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <Package2 className="h-6 w-6 text-primary" />
              <span className="">Digital Balance</span>
            </Link>
          </div>
          <div className="flex-1 py-2">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              {navLinks}
            </nav>
          </div>
          <div className="mt-auto p-4 border-t">
            <nav className="grid items-start text-sm font-medium">
              <Link
                href="#"
                onClick={() => handleLinkClick('profile')}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                  activeView === 'profile' && 'bg-primary/10 text-primary'
                )}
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
      <div className="flex flex-col bg-muted/40">
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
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
                {mobileNavLinks}
              </nav>
              <div className="mt-auto">
                <nav className="grid gap-2 text-base font-medium">
                  <Link
                    href="#"
                    onClick={() => handleLinkClick('profile')}
                     className={cn(
                      'mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground',
                      activeView === 'profile' && 'bg-muted text-foreground'
                    )}
                  >
                    <User className="h-5 w-5" />
                    Profile
                  </Link>
                  <Link
                    href="/"
                    className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground"
                  >
                    <LogOut className="h-5 w-5" />
                    Logout
                  </Link>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
          <div className="w-full flex-1 flex items-center justify-between">
            <h1 className="text-xl font-bold tracking-tight capitalize">
              {activeView === 'dashboard' ? 'Your Dashboard' : `${activeView}`}
            </h1>
            <LogActivityForm onAddActivity={handleAddActivity} />
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 overflow-auto">
          <DashboardContent activeView={activeView} activities={activities} />
        </main>
        <Chatbot />
      </div>
    </div>
  );
}
