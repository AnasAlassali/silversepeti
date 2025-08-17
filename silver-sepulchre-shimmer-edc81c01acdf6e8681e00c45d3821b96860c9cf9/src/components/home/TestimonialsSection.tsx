import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah M.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612345b?w=150&h=150&fit=crop&crop=center",
      text: "The jewelry is absolutely stunning, and the service was exceptional. Highly recommend!",
      rating: 5,
      location: "Dubai, UAE"
    },
    {
      id: 2,
      name: "Ahmed K.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=center", 
      text: "Beautiful craftsmanship and elegant designs. The perfect gift for my wife.",
      rating: 5,
      location: "Riyadh, Saudi Arabia"
    },
    {
      id: 3,
      name: "Layla H.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=center",
      text: "Exquisite quality and timeless elegance. I'm absolutely in love with my new necklace.",
      rating: 5,
      location: "Cairo, Egypt"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-advance testimonials
  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif font-bold text-foreground mb-4">
            Stories
          </h2>
          <p className="text-xl text-muted-foreground">
            What our customers say about us
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-background rounded-3xl p-12 border border-border">
            {/* Quote Icon */}
            <div className="absolute top-8 left-8">
              <Quote size={40} className="text-gold/30" />
            </div>

            {/* Navigation Arrows */}
            <div className="absolute top-8 right-8 flex gap-2">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full bg-card border border-border hover:border-gold/50 flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <ChevronLeft size={20} className="text-foreground" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full bg-card border border-border hover:border-gold/50 flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <ChevronRight size={20} className="text-foreground" />
              </button>
            </div>

            {/* Testimonial Content */}
            <div className="text-center pt-8">
              <div className="mb-8">
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-6 ring-4 ring-gold/20">
                  <img
                    src={testimonials[currentTestimonial].image}
                    alt={testimonials[currentTestimonial].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <blockquote className="text-2xl font-serif text-foreground leading-relaxed mb-6 max-w-3xl mx-auto">
                  "{testimonials[currentTestimonial].text}"
                </blockquote>

                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <span key={i} className="text-gold text-xl">★</span>
                  ))}
                </div>

                <div className="text-lg font-semibold text-primary mb-1">
                  {testimonials[currentTestimonial].name}
                </div>
                <div className="text-muted-foreground">
                  {testimonials[currentTestimonial].location}
                </div>
              </div>
            </div>

            {/* Testimonial Indicators */}
            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial 
                      ? 'bg-gold scale-125' 
                      : 'bg-muted hover:bg-gold/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;