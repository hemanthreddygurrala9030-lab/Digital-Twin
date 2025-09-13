"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { TimeAllocationChart } from "./TimeAllocationChart";
import { WeeklyTrendsChart } from "./WeeklyTrendsChart";

export default function VisualizationSection() {
  return (
    <section id="visualizations" className="bg-muted py-24 sm:py-32">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Data Visualization Showcase</h2>
          <p className="mt-4 text-lg text-foreground/70 max-w-3xl mx-auto">
            See exactly where your time goes. Our intuitive visualizations make it easy to understand your habits and make a change.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            <CarouselItem className="md:basis-1/2">
              <div className="p-1">
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle>Time Allocation</CardTitle>
                    <CardDescription>Breakdown of your digital activities.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <TimeAllocationChart />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
            <CarouselItem className="md:basis-1/2">
              <div className="p-1">
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle>Weekly Trends</CardTitle>
                    <CardDescription>Productive vs. distracting hours by day.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <WeeklyTrendsChart />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious className="-left-12" />
          <CarouselNext className="-right-12" />
        </Carousel>
      </div>
    </section>
  );
}
