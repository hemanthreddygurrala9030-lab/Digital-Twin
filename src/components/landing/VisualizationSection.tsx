"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { TimeAllocationChart } from "./TimeAllocationChart";
import { WeeklyTrendsChart } from "./WeeklyTrendsChart";

export default function VisualizationSection() {
  return (
    <section id="visualizations" className="bg-muted/50 py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Data Visualization Showcase</h2>
          <p className="mt-4 text-lg text-foreground/70">
            See exactly where your time goes. Our intuitive visualizations make it easy to understand your habits and make a change.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full max-w-2xl mx-auto"
        >
          <CarouselContent>
            <CarouselItem>
              <div className="p-1">
                <Card>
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
            <CarouselItem>
              <div className="p-1">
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
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
