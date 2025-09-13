import { Package2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Package2 className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">Digital Balance</span>
        </Link>
        <nav className="flex-1">
          <ul className="flex items-center gap-6 text-sm">
            <li><Link href="#solution" className="text-foreground/80 hover:text-primary transition-colors">Features</Link></li>
            <li><Link href="#how-it-works" className="text-foreground/80 hover:text-primary transition-colors">How It Works</Link></li>
            <li><Link href="#testimonials" className="text-foreground/80 hover:text-primary transition-colors">Testimonials</Link></li>
          </ul>
        </nav>
        <div className="flex items-center justify-end space-x-2">
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/login">Get Started</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
