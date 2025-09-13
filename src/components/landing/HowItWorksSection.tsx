import { SearchCode, BarChart3, TrendingUp } from 'lucide-react';

export default function HowItWorksSection() {
  const steps = [
    {
      step: 1,
      title: 'Analyze Your Digital Footprint',
      description: "Securely connect your devices and let our system analyze your activity patterns.",
      icon: <SearchCode className="h-12 w-12 text-primary" />,
    },
    {
      step: 2,
      title: 'See Your Habits Visualized',
      description: 'Explore intuitive charts that reveal where your time and attention go.',
      icon: <BarChart3 className="h-12 w-12 text-primary" />,
    },
    {
      step: 3,
      title: 'Improve and Grow',
      description: 'Get personalized insights and set goals to build healthier digital habits.',
      icon: <TrendingUp className="h-12 w-12 text-primary" />,
    },
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">From Data to Insight in 3 Simple Steps</h2>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.step} className="relative flex flex-col items-center text-center">
              {index < steps.length - 1 && (
                <div className="absolute top-12 left-1/2 hidden h-full w-px -translate-x-1/2 border-l-2 border-dashed border-border md:block" />
              )}
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-muted mb-6 z-10">
                {step.icon}
              </div>
              <p className="mt-2 text-sm font-bold text-primary">STEP {step.step}</p>
              <h3 className="text-xl font-semibold mt-1">{step.title}</h3>
              <p className="mt-2 text-foreground/80">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
