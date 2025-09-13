import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function CtaSection() {
  return (
    <section id="cta" className="bg-muted/50 py-16 sm:py-24">
      <div className="container text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
          Ready to take control of your digital life?
        </h2>
        <p className="mt-4 text-lg text-foreground/70 max-w-2xl mx-auto">
          Join thousands of users who are building healthier digital habits with Digital Habit Twin.
        </p>
        <div className="mt-8">
          <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/login">Get Started for Free</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
