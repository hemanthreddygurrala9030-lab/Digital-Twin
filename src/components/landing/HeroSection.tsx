import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative h-[80vh] min-h-[600px] w-full">
      <Image
        src="https://picsum.photos/seed/hero/1920/1080"
        alt="Abstract network connecting with a person's silhouette"
        fill
        className="object-cover"
        data-ai-hint="abstract network"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
        <div className="container max-w-4xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl font-headline">
            Your Digital Twin. Your Digital Balance.
          </h1>
          <p className="mt-6 text-lg text-foreground/80 md:text-xl">
            Digital Habit Twin models your personal behaviors through digital simulations to help you improve awareness and achieve digital well-being.
          </p>
          <div className="mt-10">
            <Button size="lg" asChild>
              <Link href="#visualizations">See Your Habits</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
