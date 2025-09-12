import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  User, 
  Calendar, 
  Trophy, 
  Target, 
  Clock, 
  Heart, 
  Brain, 
  Settings,
  Edit,
  Share2
} from "lucide-react";

const ProfileSection = () => {
  const userStats = {
    meditationMinutes: 1247,
    streakDays: 12,
    moodEntries: 45,
    coursesCompleted: 3,
    badgesEarned: 8,
    joinedDate: "March 2024",
  };

  const recentAchievements = [
    { 
      title: "Mindful Beginner", 
      description: "Complete 7 consecutive days of meditation",
      earned: true,
      icon: "🧘‍♀️"
    },
    { 
      title: "Mood Tracker", 
      description: "Log your mood for 30 days",
      progress: 75,
      icon: "❤️"
    },
    { 
      title: "Early Bird", 
      description: "Complete 10 morning meditations",
      progress: 60,
      icon: "🌅"
    },
    { 
      title: "Community Helper", 
      description: "Support 5 community members",
      progress: 40,
      icon: "🤝"
    },
  ];

  const weeklyGoals = [
    { goal: "Meditate 5 times", current: 3, target: 5 },
    { goal: "Log mood daily", current: 6, target: 7 },
    { goal: "Complete wellness course", current: 2, target: 3 },
  ];

  return (
    <section className="min-h-screen pt-20 pb-10 px-6">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-12 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Your <span className="text-primary">Profile</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Track your progress and celebrate your mental wellness journey
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="shadow-ocean">
              <CardContent className="pt-6">
                <div className="text-center">
                  <Avatar className="w-24 h-24 mx-auto mb-4">
                    <AvatarImage src="/placeholder-avatar.jpg" />
                    <AvatarFallback className="bg-gradient-ocean text-primary-foreground text-2xl font-bold">
                      <User className="w-12 h-12" />
                    </AvatarFallback>
                  </Avatar>
                  
                  <h3 className="text-xl font-bold text-foreground mb-2">Alex Johnson</h3>
                  <p className="text-muted-foreground mb-4">Mindfulness Enthusiast</p>
                  
                  <div className="flex justify-center space-x-2 mb-6">
                    <Badge variant="secondary" className="bg-ocean-light/20 text-ocean-deep">
                      <Calendar className="w-3 h-3 mr-1" />
                      Joined {userStats.joinedDate}
                    </Badge>
                  </div>
                  
                  <div className="flex justify-center space-x-2">
                    <Button variant="ocean" size="sm">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Profile
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="shadow-wave">
              <CardHeader>
                <CardTitle className="text-lg">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <span className="text-sm">Meditation Time</span>
                  </div>
                  <span className="font-semibold">{userStats.meditationMinutes} min</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <Target className="w-4 h-4 text-teal-medium" />
                    <span className="text-sm">Current Streak</span>
                  </div>
                  <span className="font-semibold">{userStats.streakDays} days</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <Heart className="w-4 h-4 text-accent" />
                    <span className="text-sm">Mood Entries</span>
                  </div>
                  <span className="font-semibold">{userStats.moodEntries}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <Trophy className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm">Badges Earned</span>
                  </div>
                  <span className="font-semibold">{userStats.badgesEarned}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Weekly Goals */}
            <Card className="shadow-wave">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="w-5 h-5 text-primary" />
                  <span>This Week's Goals</span>
                </CardTitle>
                <CardDescription>
                  Track your progress towards weekly wellness targets
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {weeklyGoals.map((goal, index) => {
                  const progress = (goal.current / goal.target) * 100;
                  return (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{goal.goal}</span>
                        <span className="text-sm text-muted-foreground">
                          {goal.current}/{goal.target}
                        </span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="shadow-wave">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  <span>Achievements</span>
                </CardTitle>
                <CardDescription>
                  Your wellness milestones and progress
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {recentAchievements.map((achievement, index) => (
                    <div 
                      key={index}
                      className={`p-4 rounded-lg border transition-all duration-300 ${
                        achievement.earned 
                          ? 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800' 
                          : 'bg-muted/50 border-border hover:bg-muted/70'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <span className="text-2xl">{achievement.icon}</span>
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm mb-1">
                            {achievement.title}
                          </h4>
                          <p className="text-xs text-muted-foreground mb-2">
                            {achievement.description}
                          </p>
                          
                          {achievement.earned ? (
                            <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                              Completed ✓
                            </Badge>
                          ) : achievement.progress ? (
                            <div className="space-y-1">
                              <Progress value={achievement.progress} className="h-1" />
                              <span className="text-xs text-muted-foreground">
                                {achievement.progress}% complete
                              </span>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Settings & Preferences */}
            <Card className="shadow-calm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="w-5 h-5 text-muted-foreground" />
                  <span>Settings & Preferences</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Button variant="outline" className="justify-start h-auto py-4">
                    <div className="text-left">
                      <div className="font-medium">Notification Settings</div>
                      <div className="text-xs text-muted-foreground">
                        Customize your alerts and reminders
                      </div>
                    </div>
                  </Button>
                  
                  <Button variant="outline" className="justify-start h-auto py-4">
                    <div className="text-left">
                      <div className="font-medium">Privacy Controls</div>
                      <div className="text-xs text-muted-foreground">
                        Manage your data and sharing preferences
                      </div>
                    </div>
                  </Button>
                  
                  <Button variant="outline" className="justify-start h-auto py-4">
                    <div className="text-left">
                      <div className="font-medium">Account Security</div>
                      <div className="text-xs text-muted-foreground">
                        Update password and security settings
                      </div>
                    </div>
                  </Button>
                  
                  <Button variant="outline" className="justify-start h-auto py-4">
                    <div className="text-left">
                      <div className="font-medium">Export Data</div>
                      <div className="text-xs text-muted-foreground">
                        Download your wellness data
                      </div>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;