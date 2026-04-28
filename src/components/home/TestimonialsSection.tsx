'use client';

import { Star } from 'lucide-react';

import { SectionHeader } from '@/components/shared/SectionHeader';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { testimonials } from './homeData';

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1 text-amber-300" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} className={`h-4 w-4 ${index < rating ? 'fill-current' : 'text-slate-500'}`} />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={isVisible ? 'animate-fade-up' : 'opacity-0 translate-y-6'}>
          <SectionHeader
            label="Testimonials"
            title="Trusted by commuters, fleets, and everyday drivers"
            subtitle="See how different travelers use Road Watch to avoid surprises and keep trips moving."
          />
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.name}
              className={`rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg transition-all duration-500 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <RatingStars rating={testimonial.rating} />
              <blockquote className="mt-4 text-base leading-7 text-slate-200">“{testimonial.quote}”</blockquote>
              <footer className="mt-6 border-t border-white/10 pt-4">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="text-sm text-slate-400">
                  {testimonial.role} • {testimonial.location}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
