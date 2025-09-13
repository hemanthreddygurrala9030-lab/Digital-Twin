import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative h-[90vh] min-h-[700px] w-full flex items-center justify-center">
      <Image
        src="https://picsum.photos/seed/hero/1920/1280"
        alt="Abstract network connecting with a person's silhouette"
        fill
        className="object-cover"
        data-ai-hint="abstract network"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/80 to-background" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
        <div className="container max-w-4xl">
           <span className="text-primary font-semibold tracking-wider uppercase">Your Digital Twin</span>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl font-headline mt-2">
            Achieve Perfect Digital Balance
          </h1>
          <p className="mt-6 text-lg text-foreground/80 md:text-xl max-w-2xl mx-auto">
            Our AI-powered digital twin models your online behavior to help you cultivate focus, improve well-being, and master your digital world.
          </p>
          <div className="mt-10 flex gap-4 justify-center">
            <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/login">Get Started for Free</Link>
            </Button>
             <Button size="lg" variant="outline" asChild>
              <Link href="#visualizations">See How It Works</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
