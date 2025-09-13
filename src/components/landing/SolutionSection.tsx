import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ShieldCheck, BrainCircuit, UserCog, HeartPulse } from 'lucide-react';

export default function SolutionSection() {
  const features = [
    {
      title: 'Continuous Behavior Tracking',
      description: 'The system tracks and analyzes your digital interactions to build a detailed profile of your habits.',
      icon: <ShieldCheck className="h-10 w-10" />,
    },
    {
      title: 'Actionable Insights',
      description: 'We categorize your activities as productive or distracting, providing clear insights.',
      icon: <BrainCircuit className="h-10 w-10" />,
    },
    {
      title: 'Personalized Guidance',
      description: 'Receive personalized advice and set goals to improve your focus and reduce distractions.',
      icon: <UserCog className="h-10 w-10" />,
    },
    {
      title: 'Empowering Well-being',
      description: 'Take control of your digital environment for better performance and well-being.',
      icon: <HeartPulse className="h-10 w-10" />,
    },
  ];

  return (
    <section id="solution" className="bg-muted py-24 sm:py-32">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Introducing Your Digital Habit Twin</h2>
          <p className="mt-4 text-lg text-foreground/70 max-w-3xl mx-auto">
            A comprehensive AI tool designed to help you understand, visualize, and improve your digital life.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="flex flex-col items-center text-center p-6 bg-card shadow-lg transition-transform transform hover:-translate-y-2">
              <div className="mb-4 text-accent">{feature.icon}</div>
              <CardHeader className="p-0">
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardDescription className="mt-2 text-base text-foreground/80">
                {feature.description}
              </CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
