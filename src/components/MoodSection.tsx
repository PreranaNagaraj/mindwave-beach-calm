import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Smile, Frown, Meh, Heart, TrendingUp, Calendar } from "lucide-react";
import moodWaves from "@/assets/mood-waves.jpg";

const MoodSection = () => {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [moodHistory, setMoodHistory] = useState([
    { date: "Today", mood: "happy", energy: 8 },
    { date: "Yesterday", mood: "neutral", energy: 6 },
    { date: "2 days ago", mood: "sad", energy: 4 },
    { date: "3 days ago", mood: "happy", energy: 9 },
    { date: "4 days ago", mood: "neutral", energy: 7 },
  ]);

  const moods = [
    {
      id: "happy",
      label: "Great",
      icon: Smile,
      color: "text-green-500",
      bgColor: "bg-green-50 dark:bg-green-950/20",
      description: "Feeling wonderful and energetic",
    },
    {
      id: "neutral",
      label: "Okay",
      icon: Meh,
      color: "text-yellow-500",
      bgColor: "bg-yellow-50 dark:bg-yellow-950/20",
      description: "Balanced and steady",
    },
    {
      id: "sad",
      label: "Low",
      icon: Frown,
      color: "text-blue-500",
      bgColor: "bg-blue-50 dark:bg-blue-950/20",
      description: "Feeling down or overwhelmed",
    },
  ];

  const handleMoodSelect = (moodId: string) => {
    setSelectedMood(moodId);
    // Update mood history with today's entry
    const updatedHistory = [
      { date: "Today", mood: moodId, energy: Math.floor(Math.random() * 10) + 1 },
      ...moodHistory.filter(entry => entry.date !== "Today"),
    ];
    setMoodHistory(updatedHistory);
  };

  return (
    <section className="min-h-screen pt-20 pb-10 px-6">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-12 fade-in-up">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden shadow-ocean">
            <img 
              src={moodWaves} 
              alt="Mood Tracking" 
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Mood <span className="text-teal-medium">Tracker</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Track your emotional journey and discover patterns in your mental wellness
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Mood Selection */}
          <div className="space-y-6">
            <Card className="shadow-wave">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Heart className="w-5 h-5 text-primary" />
                  <span>How are you feeling today?</span>
                </CardTitle>
                <CardDescription>
                  Select your current mood to track your emotional well-being
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {moods.map((mood) => {
                    const Icon = mood.icon;
                    const isSelected = selectedMood === mood.id;
                    return (
                      <Button
                        key={mood.id}
                        variant={isSelected ? "ocean" : "outline"}
                        className={`h-24 flex-col space-y-2 transition-all duration-300 ${
                          isSelected ? 'shadow-ocean' : 'hover:shadow-wave'
                        }`}
                        onClick={() => handleMoodSelect(mood.id)}
                      >
                        <Icon className={`w-8 h-8 ${isSelected ? 'text-primary-foreground' : mood.color}`} />
                        <span className="text-sm font-medium">{mood.label}</span>
                      </Button>
                    );
                  })}
                </div>
                
                {selectedMood && (
                  <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20 fade-in-up">
                    <p className="text-sm text-muted-foreground">
                      {moods.find(m => m.id === selectedMood)?.description}
                    </p>
                    <Button variant="teal" size="sm" className="mt-3">
                      Add Note
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Insights */}
            <Card className="shadow-calm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-teal-medium" />
                  <span>Weekly Insights</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <span className="text-sm">Positive Days</span>
                    <span className="font-semibold text-green-600">5/7</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-ocean-light/10 rounded-lg">
                    <span className="text-sm">Average Energy</span>
                    <span className="font-semibold text-ocean-medium">7.2/10</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-teal-light/10 rounded-lg">
                    <span className="text-sm">Meditation Streak</span>
                    <span className="font-semibold text-teal-deep">12 days</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Mood History */}
          <div className="space-y-6">
            <Card className="shadow-wave">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>Recent Mood History</span>
                </CardTitle>
                <CardDescription>
                  Your emotional journey over the past week
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {moodHistory.map((entry, index) => {
                    const mood = moods.find(m => m.id === entry.mood);
                    const Icon = mood?.icon || Meh;
                    return (
                      <div 
                        key={index}
                        className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 rounded-full ${mood?.bgColor} flex items-center justify-center`}>
                            <Icon className={`w-5 h-5 ${mood?.color}`} />
                          </div>
                          <div>
                            <div className="font-medium text-sm">{entry.date}</div>
                            <div className="text-xs text-muted-foreground">{mood?.label}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">Energy: {entry.energy}/10</div>
                          <div className="w-16 h-2 bg-muted rounded-full mt-1">
                            <div 
                              className="h-2 bg-gradient-ocean rounded-full"
                              style={{ width: `${entry.energy * 10}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-calm">
              <CardHeader>
                <CardTitle>Feeling Low?</CardTitle>
                <CardDescription>
                  Here are some activities that might help
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="wave" className="w-full justify-start">
                  🧘‍♀️ 5-minute breathing exercise
                </Button>
                <Button variant="calm" className="w-full justify-start">
                  🎵 Listen to calming music
                </Button>
                <Button variant="beach" className="w-full justify-start">
                  📝 Write in your journal
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  📞 Talk to a friend
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MoodSection;