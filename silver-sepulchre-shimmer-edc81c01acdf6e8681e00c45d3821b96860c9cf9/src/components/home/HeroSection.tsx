import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-jewelry.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Luxury Jewelry Collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-foreground">
        <div className="max-w-4xl mx-auto">
          {/* Animated Badge */}
          <div className="inline-flex items-center bg-card/20 backdrop-blur-sm border border-gold/20 rounded-full px-6 py-3 mb-8 animate-float">
            <span className="text-gold mr-2">✨</span>
            <span className="text-sm font-medium">Handcrafted Excellence Since 2020</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
            Luxury
            <span className="block bg-gradient-to-r from-gold to-accent bg-clip-text text-transparent">
              Redefined
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Discover our exquisite collection of handcrafted silver and gold jewelry. 
            Where timeless elegance meets contemporary design.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <Link to="/collections" className="btn-hero group">
              Explore Collection
              <ArrowRight size={24} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            
            <button className="btn-ghost group flex items-center">
              <Play size={20} className="mr-2" />
              Watch Our Story
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="glass-card p-6 text-center backdrop-blur-sm">
              <div className="text-3xl font-bold text-gold mb-2">50K+</div>
              <div className="text-white/80">Happy Customers</div>
            </div>
            <div className="glass-card p-6 text-center backdrop-blur-sm">
              <div className="text-3xl font-bold text-gold mb-2">500+</div>
              <div className="text-white/80">Unique Designs</div>
            </div>
            <div className="glass-card p-6 text-center backdrop-blur-sm">
              <div className="text-3xl font-bold text-gold mb-2">4.9</div>
              <div className="text-white/80">Customer Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;