import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function CtaSection() {
  return (
    <section id="cta" className="bg-muted py-24 sm:py-32">
      <div className="container text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
          Ready to take control of your digital life?
        </h2>
        <p className="mt-4 text-lg text-foreground/70 max-w-2xl mx-auto">
          Join thousands of users who are building healthier digital habits with Digital Balance.
        </p>
        <div className="mt-10">
          <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg transform hover:scale-105 transition-transform">
            <Link href="/login">Get Started for Free</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
