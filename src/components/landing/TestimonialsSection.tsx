import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Sarah L.',
      role: 'University Student',
      quote: "Digital Balance helped me reclaim hours of study time I didn't know I was losing. My grades have never been better!",
      avatar: 'https://picsum.photos/seed/student/100/100',
      avatarFallback: 'SL',
      avatarHint: 'student portrait',
    },
    {
      name: 'Mark C.',
      role: 'Remote Developer',
      quote: "As a remote worker, the line between work and distraction is blurry. This app brought clarity and helped me stay focused on my projects.",
      avatar: 'https://picsum.photos/seed/worker/100/100',
      avatarFallback: 'MC',
      avatarHint: 'worker portrait',
    },
    {
      name: 'Elena P.',
      role: 'Graphic Designer',
      quote: 'My creativity depends on deep focus. Digital Balance silences the noise, allowing me to dive into my work without interruption.',
      avatar: 'https://picsum.photos/seed/creative/100/100',
      avatarFallback: 'EP',
      avatarHint: 'creative portrait',
    },
  ];

  return (
    <section id="testimonials" className="py-24 sm:py-32">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">What Our Users Are Saying</h2>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="bg-card shadow-lg">
              <CardContent className="pt-8 flex flex-col h-full">
                <blockquote className="italic text-foreground/80 flex-grow text-lg">"{testimonial.quote}"</blockquote>
                <div className="flex items-center gap-4 mt-8 pt-6 border-t">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.avatarHint} />
                    <AvatarFallback>{testimonial.avatarFallback}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-base">{testimonial.name}</p>
                    <p className="text-sm text-foreground/70">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
