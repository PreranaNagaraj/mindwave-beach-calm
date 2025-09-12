import { Button } from "@/components/ui/button";
import { Play, Waves, Heart } from "lucide-react";
import heroBeach from "@/assets/hero-beach.jpg";

interface HeroSectionProps {
  onSectionChange: (section: string) => void;
}

const HeroSection = ({ onSectionChange }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroBeach})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-deep/30 via-transparent to-background/60" />
      </div>

      {/* Animated Wave Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-ocean-light/10 rounded-full blur-xl wave-animation" />
        <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-teal-light/15 rounded-full blur-lg gentle-float" />
        <div className="absolute bottom-1/4 left-1/3 w-40 h-40 bg-primary/5 rounded-full blur-2xl wave-animation" style={{ animationDelay: '2s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto fade-in-up">
          {/* Main Headline */}
          <div className="mb-6">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4 leading-tight">
              Find Your
              <span className="block bg-gradient-hero bg-clip-text text-transparent wave-animation">
                Inner Peace
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Your personal sanctuary for mental wellness, mindfulness, and emotional balance. 
              Ride the waves of tranquility with MindWave.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              variant="hero"
              size="lg"
              onClick={() => onSectionChange('meditation')}
              className="text-lg px-8 py-6 min-w-[200px]"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Meditating
            </Button>
            
            <Button 
              variant="wave"
              size="lg"
              onClick={() => onSectionChange('mood')}
              className="text-lg px-8 py-6 min-w-[200px]"
            >
              <Heart className="w-5 h-5 mr-2" />
              Track Mood
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="glass rounded-xl p-6 text-center gentle-float">
              <div className="text-3xl font-bold text-primary mb-2">10K+</div>
              <div className="text-muted-foreground">Guided Sessions</div>
            </div>
            
            <div className="glass rounded-xl p-6 text-center gentle-float" style={{ animationDelay: '1s' }}>
              <div className="text-3xl font-bold text-teal-medium mb-2">50K+</div>
              <div className="text-muted-foreground">Happy Users</div>
            </div>
            
            <div className="glass rounded-xl p-6 text-center gentle-float" style={{ animationDelay: '2s' }}>
              <div className="text-3xl font-bold text-accent mb-2">24/7</div>
              <div className="text-muted-foreground">Support Available</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <Waves className="w-6 h-6 text-muted-foreground" />
      </div>
    </section>
  );
};

export default HeroSection;