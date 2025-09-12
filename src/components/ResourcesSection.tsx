import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Video, Headphones, Users, ExternalLink, Star } from "lucide-react";

const ResourcesSection = () => {
  const resourceCategories = [
    {
      title: "Articles & Guides",
      icon: BookOpen,
      description: "Expert-written content on mental wellness",
      color: "ocean",
      resources: [
        {
          title: "Understanding Anxiety: A Beginner's Guide",
          type: "Article",
          duration: "5 min read",
          rating: 4.8,
        },
        {
          title: "Building Healthy Sleep Habits",
          type: "Guide",
          duration: "8 min read",
          rating: 4.9,
        },
        {
          title: "Mindfulness in Daily Life",
          type: "Article",
          duration: "6 min read",
          rating: 4.7,
        },
      ],
    },
    {
      title: "Video Content",
      icon: Video,
      description: "Guided sessions and educational videos",
      color: "teal",
      resources: [
        {
          title: "10-Minute Morning Yoga Flow",
          type: "Video",
          duration: "10 min",
          rating: 4.9,
        },
        {
          title: "Stress Management Techniques",
          type: "Workshop",
          duration: "25 min",
          rating: 4.8,
        },
        {
          title: "Progressive Muscle Relaxation",
          type: "Tutorial",
          duration: "15 min",
          rating: 4.6,
        },
      ],
    },
    {
      title: "Audio Resources",
      icon: Headphones,
      description: "Podcasts, music, and ambient sounds",
      color: "beach",
      resources: [
        {
          title: "Nature Sounds: Ocean Waves",
          type: "Audio",
          duration: "60 min",
          rating: 4.9,
        },
        {
          title: "Guided Sleep Stories",
          type: "Podcast",
          duration: "30 min",
          rating: 4.8,
        },
        {
          title: "Binaural Beats for Focus",
          type: "Music",
          duration: "45 min",
          rating: 4.7,
        },
      ],
    },
    {
      title: "Community",
      icon: Users,
      description: "Connect with others on similar journeys",
      color: "calm",
      resources: [
        {
          title: "Weekly Support Group",
          type: "Live Session",
          duration: "60 min",
          rating: 4.9,
        },
        {
          title: "Mindfulness Circle",
          type: "Community",
          duration: "Ongoing",
          rating: 4.8,
        },
        {
          title: "Peer Mentorship Program",
          type: "Program",
          duration: "12 weeks",
          rating: 4.7,
        },
      ],
    },
  ];

  const getVariant = (color: string) => {
    switch (color) {
      case "ocean": return "ocean";
      case "teal": return "teal";
      case "beach": return "beach";
      case "calm": return "calm";
      default: return "outline";
    }
  };

  return (
    <section className="min-h-screen pt-20 pb-10 px-6">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-12 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Wellness <span className="text-accent">Resources</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our comprehensive library of mental health resources, from expert articles to community support
          </p>
        </div>

        {/* Featured Resource */}
        <div className="mb-12">
          <Card className="shadow-ocean border-primary/20 bg-gradient-calm">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0 md:mr-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    🌟 Featured: Mental Health First Aid Course
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Learn essential skills to support yourself and others in mental health crises. 
                    This comprehensive course covers recognition, response, and recovery strategies.
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                    <span>⏱️ 2 hours</span>
                    <span>📚 Certificate included</span>
                    <span>⭐ 4.9/5 rating</span>
                  </div>
                </div>
                <Button variant="hero" size="lg" className="shrink-0">
                  Start Course
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Resource Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {resourceCategories.map((category) => {
            const Icon = category.icon;
            return (
              <Card key={category.title} className="shadow-wave hover:shadow-ocean transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-${category.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{category.title}</CardTitle>
                      <CardDescription>{category.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-3">
                    {category.resources.map((resource, index) => (
                      <div 
                        key={index}
                        className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        <div className="flex-1">
                          <h4 className="font-medium text-sm mb-1">{resource.title}</h4>
                          <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                            <span className="bg-secondary px-2 py-1 rounded">
                              {resource.type}
                            </span>
                            <span>{resource.duration}</span>
                            <div className="flex items-center space-x-1">
                              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                              <span>{resource.rating}</span>
                            </div>
                          </div>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="ml-3 shrink-0"
                        >
                          View
                        </Button>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    variant={getVariant(category.color)}
                    className="w-full mt-4"
                  >
                    View All {category.title}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Emergency Resources */}
        <div className="mt-12">
          <Card className="shadow-wave border-destructive/20 bg-destructive/5">
            <CardHeader>
              <CardTitle className="text-destructive">Crisis Support</CardTitle>
              <CardDescription>
                If you're experiencing a mental health crisis, immediate help is available
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4">
                  <h4 className="font-semibold mb-2">Crisis Text Line</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Text HOME to 741741
                  </p>
                  <Button variant="outline" size="sm">
                    Learn More
                  </Button>
                </div>
                <div className="text-center p-4">
                  <h4 className="font-semibold mb-2">National Suicide Prevention Lifeline</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Call 988
                  </p>
                  <Button variant="outline" size="sm">
                    Get Help
                  </Button>
                </div>
                <div className="text-center p-4">
                  <h4 className="font-semibold mb-2">Emergency Services</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Call 911
                  </p>
                  <Button variant="outline" size="sm">
                    Emergency
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ResourcesSection;