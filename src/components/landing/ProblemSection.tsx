import Image from 'next/image';
import { Split, ZapOff, PieChart } from 'lucide-react';

export default function ProblemSection() {
  const problems = [
    {
      title: 'Attention Fragmented',
      description: 'Constant notifications and social media addiction reduce productivity.',
      icon: <Split className="h-8 w-8 text-primary" />,
    },
    {
      title: 'Mental Fatigue',
      description: 'Unchecked digital habits lead to stress and burnout.',
      icon: <ZapOff className="h-8 w-8 text-primary" />,
    },
    {
      title: 'Lost in Data',
      description: 'The lack of a tool to visualize digital habits prevents corrective action.',
      icon: <PieChart className="h-8 w-8 text-primary" />,
    },
  ];

  return (
    <section id="problem" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Overwhelmed by Digital Distractions?</h2>
          <p className="mt-4 text-lg text-foreground/70">
            In today's hyper-connected world, it's easy to lose focus and feel drained.
          </p>
        </div>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            {problems.map((problem) => (
              <div key={problem.title} className="flex items-start gap-4">
                <div className="flex-shrink-0">{problem.icon}</div>
                <div>
                  <h3 className="text-xl font-semibold">{problem.title}</h3>
                  <p className="mt-1 text-foreground/80">{problem.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center">
            <Image
              src="https://picsum.photos/seed/problem/800/600"
              alt="Person overwhelmed by digital icons"
              width={800}
              height={600}
              className="rounded-lg shadow-2xl"
              data-ai-hint="person overwhelm"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
