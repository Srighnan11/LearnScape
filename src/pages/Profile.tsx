import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Trophy, Star, Target, Award, Edit2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { user } = useAuth();

  // Mock data for achievements and statistics
  const achievements = [
    { id: 1, title: "First Quiz Master", description: "Completed your first quiz", icon: Trophy, earned: true },
    { id: 2, title: "Perfect Score", description: "Scored 100% on any quiz", icon: Star, earned: false },
    { id: 3, title: "Streak Master", description: "Maintained a 7-day quiz streak", icon: Target, earned: false },
    { id: 4, title: "Subject Expert", description: "Mastered all questions in a subject", icon: Award, earned: false },
  ];

  const statistics = [
    { label: "Total Quizzes", value: "12" },
    { label: "Average Score", value: "85%" },
    { label: "Current Streak", value: "3 days" },
    { label: "Total XP", value: user?.xp || "0" },
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
        <div className="relative">
          <Avatar className="h-32 w-32">
            <AvatarImage src={user?.avatar} alt={user?.name} />
            <AvatarFallback className="text-4xl bg-quiz-primary/20 text-quiz-primary">
              {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
            </AvatarFallback>
          </Avatar>
          <Button
            variant="outline"
            size="icon"
            className="absolute bottom-0 right-0 rounded-full"
          >
            <Edit2 className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl font-bold">{user?.name}</h1>
          <p className="text-muted-foreground">{user?.email}</p>
          <div className="mt-4 flex items-center justify-center md:justify-start gap-2">
            <Trophy className="h-5 w-5 text-yellow-500" />
            <span className="font-medium">{user?.xp || 0} XP</span>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statistics.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle>Achievements</CardTitle>
          <CardDescription>Track your progress and unlock rewards</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`flex items-center gap-4 p-4 rounded-lg border ${
                  achievement.earned
                    ? 'bg-quiz-primary/10 border-quiz-primary/20'
                    : 'bg-muted/50 border-border/50'
                }`}
              >
                <div className={`p-2 rounded-full ${
                  achievement.earned
                    ? 'bg-quiz-primary/20 text-quiz-primary'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  <achievement.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-medium">{achievement.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {achievement.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Your latest quiz attempts and achievements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Mock recent activity */}
            <div className="flex items-center gap-4 p-4 rounded-lg border border-border/50">
              <div className="p-2 rounded-full bg-green-500/20 text-green-500">
                <Trophy className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">Completed Physics Quiz</p>
                <p className="text-sm text-muted-foreground">Scored 90% • 2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-lg border border-border/50">
              <div className="p-2 rounded-full bg-blue-500/20 text-blue-500">
                <Star className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">Earned "First Quiz Master" Achievement</p>
                <p className="text-sm text-muted-foreground">Yesterday</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profile; 