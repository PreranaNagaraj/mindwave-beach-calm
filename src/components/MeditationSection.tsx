import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Play, Pause, RotateCcw, Timer, Waves, Brain, Sunset, Moon } from "lucide-react";
import meditationIcon from "@/assets/meditation-icon.jpg";

const MeditationSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null as any);

  const meditationSessions = [
    {
      id: 1,
      title: "Ocean Waves",
      duration: "10 min",
      description: "Relax with the soothing sounds of gentle ocean waves",
      icon: Waves,
      color: "ocean",
      difficulty: "Beginner",
    },
    {
      id: 2,
      title: "Deep Focus",
      duration: "15 min",
      description: "Enhance concentration and mental clarity",
      icon: Brain,
      color: "teal",
      difficulty: "Intermediate",
    },
    {
      id: 3,
      title: "Sunset Calm",
      duration: "20 min",
      description: "Evening meditation for peaceful transitions",
      icon: Sunset,
      color: "beach",
      difficulty: "Beginner",
    },
    {
      id: 4,
      title: "Night Rest",
      duration: "25 min",
      description: "Prepare your mind for restorative sleep",
      icon: Moon,
      color: "calm",
      difficulty: "Advanced",
    },
  ];

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <section className="min-h-screen pt-20 pb-10 px-6">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-12 fade-in-up">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden shadow-ocean">
            <img 
              src={meditationIcon} 
              alt="Meditation" 
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Meditation <span className="text-primary">Sessions</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose from our curated collection of mindfulness practices designed to bring peace to your day
          </p>
        </div>

        {/* Session Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {meditationSessions.map((session) => {
            const Icon = session.icon;
            return (
              <Card 
                key={session.id}
                className={`cursor-pointer transition-all duration-300 hover:shadow-wave hover:-translate-y-1 ${
                  selectedSession?.id === session.id ? 'ring-2 ring-primary shadow-ocean' : ''
                }`}
                onClick={() => setSelectedSession(session)}
              >
                <CardHeader className="text-center pb-3">
                  <div className="w-12 h-12 mx-auto mb-3 bg-gradient-ocean rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg">{session.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {session.duration} • {session.difficulty}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground text-center">
                    {session.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Player Section */}
        {selectedSession && (
          <div className="max-w-2xl mx-auto fade-in-up">
            <Card className="shadow-ocean border-ocean-light/20">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-hero rounded-full flex items-center justify-center">
                  <selectedSession.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl">{selectedSession.title}</CardTitle>
                <CardDescription className="text-lg">
                  {selectedSession.duration} meditation session
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Progress Bar */}
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-gradient-ocean h-2 rounded-full transition-all duration-500"
                    style={{ width: isPlaying ? '35%' : '0%' }}
                  />
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center space-x-4">
                  <Button variant="outline" size="icon">
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                  
                  <Button 
                    variant="hero" 
                    size="lg"
                    className="w-16 h-16 rounded-full"
                    onClick={togglePlayPause}
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6" />
                    ) : (
                      <Play className="w-6 h-6 ml-1" />
                    )}
                  </Button>
                  
                  <Button variant="outline" size="icon">
                    <Timer className="w-4 h-4" />
                  </Button>
                </div>

                {/* Time Display */}
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{isPlaying ? '3:45' : '0:00'}</span>
                  <span>{selectedSession.duration}</span>
                </div>

                {/* Session Info */}
                <div className="text-center pt-4 border-t border-border">
                  <p className="text-muted-foreground mb-4">
                    {selectedSession.description}
                  </p>
                  <div className="flex justify-center space-x-4 text-sm">
                    <span className="bg-secondary px-3 py-1 rounded-full">
                      {selectedSession.difficulty}
                    </span>
                    <span className="bg-secondary px-3 py-1 rounded-full">
                      Guided
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
};

export default MeditationSection;