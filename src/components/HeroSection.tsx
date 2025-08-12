import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-hero-gradient overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--primary-light)_0%,_transparent_70%)]" />
      </div>

      <div className="container-premium relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Hero Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6 animate-fade-up">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-sm font-medium">Premium Quality Collection</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 animate-fade-up text-shadow">
            Premium T-Shirts
            <br />
            <span className="text-white/90">Perfect Fit</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-2xl mx-auto animate-fade-up">
            Discover our collection of 6 premium t-shirts crafted with precision. 
            From Formula 1 inspired designs to timeless essentials.
          </p>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-6 mb-10 animate-fade-up">
            <div className="flex items-center gap-2 text-white/90">
              <div className="w-2 h-2 bg-white rounded-full" />
              <span>220-240 GSM Premium Cotton</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <div className="w-2 h-2 bg-white rounded-full" />
              <span>Oversized & Regular Fits</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <div className="w-2 h-2 bg-white rounded-full" />
              <span>Free Shipping Above ₹999</span>
            </div>
          </div>

          {/* Call to Action */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-up">
            <Link to="/products">
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-3 text-lg group"
              >
                Shop Collection
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/size-guide">
              <Button 
                variant="outline" 
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm px-8 py-3 text-lg"
              >
                Size Guide
              </Button>
            </Link>
          </div>

          {/* Coming Soon Message */}
          <div className="mt-12 animate-fade-up">
            <p className="text-white/60 text-sm">
              This is just the beginning of our journey
            </p>
            <p className="text-white/80 font-medium mt-1">
              More premium styles coming soon...
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;