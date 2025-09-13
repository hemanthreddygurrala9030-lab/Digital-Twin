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
    <section id="how-it-works" className="py-24 sm:py-32">
      <div className="container">
        <div className="text-center mb-16">
           <p className="text-primary font-semibold tracking-wider uppercase">How It Works</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline mt-2">From Data to Insight in 3 Simple Steps</h2>
        </div>
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-0 top-14 hidden md:flex items-center"
          >
            <div className="w-full border-t-2 border-dashed border-border"></div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.step} className="relative flex flex-col items-center text-center">
                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-muted mb-6 z-10 border-4 border-background">
                  {step.icon}
                </div>
                <h3 className="text-xl font-semibold mt-1">{step.title}</h3>
                <p className="mt-2 text-foreground/80">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
