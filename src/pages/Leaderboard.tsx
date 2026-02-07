import React from 'react';
import { Trophy, Medal, Star, Target } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from '@/contexts/AuthContext';

// Mock data for leaderboard
const mockLeaderboardData = {
  overall: [
    { id: 1, name: "Alex Johnson", xp: 2500, avatar: null, streak: 7, quizzes: 25 },
    { id: 2, name: "Sarah Chen", xp: 2300, avatar: null, streak: 5, quizzes: 22 },
    { id: 3, name: "Michael Brown", xp: 2100, avatar: null, streak: 3, quizzes: 20 },
    { id: 4, name: "Emma Wilson", xp: 2000, avatar: null, streak: 4, quizzes: 18 },
    { id: 5, name: "David Lee", xp: 1900, avatar: null, streak: 6, quizzes: 17 },
    { id: 6, name: "Lisa Anderson", xp: 1800, avatar: null, streak: 2, quizzes: 16 },
    { id: 7, name: "James Smith", xp: 1700, avatar: null, streak: 1, quizzes: 15 },
    { id: 8, name: "Sophia Garcia", xp: 1600, avatar: null, streak: 3, quizzes: 14 },
    { id: 9, name: "William Taylor", xp: 1500, avatar: null, streak: 2, quizzes: 13 },
    { id: 10, name: "Olivia Martinez", xp: 1400, avatar: null, streak: 1, quizzes: 12 },
  ],
  physics: [
    { id: 1, name: "Michael Brown", xp: 1200, avatar: null, streak: 5, quizzes: 15 },
    { id: 2, name: "Sarah Chen", xp: 1100, avatar: null, streak: 4, quizzes: 14 },
    { id: 3, name: "Alex Johnson", xp: 1000, avatar: null, streak: 3, quizzes: 12 },
    { id: 4, name: "Emma Wilson", xp: 900, avatar: null, streak: 2, quizzes: 10 },
    { id: 5, name: "David Lee", xp: 800, avatar: null, streak: 1, quizzes: 8 },
    { id: 6, name: "Lisa Anderson", xp: 700, avatar: null, streak: 2, quizzes: 7 },
    { id: 7, name: "James Smith", xp: 600, avatar: null, streak: 1, quizzes: 6 },
    { id: 8, name: "Sophia Garcia", xp: 500, avatar: null, streak: 1, quizzes: 5 },
    { id: 9, name: "William Taylor", xp: 400, avatar: null, streak: 1, quizzes: 4 },
    { id: 10, name: "Olivia Martinez", xp: 300, avatar: null, streak: 1, quizzes: 3 },
  ],
  chemistry: [
    { id: 1, name: "Sarah Chen", xp: 1300, avatar: null, streak: 6, quizzes: 16 },
    { id: 2, name: "Alex Johnson", xp: 1200, avatar: null, streak: 4, quizzes: 15 },
    { id: 3, name: "Michael Brown", xp: 1100, avatar: null, streak: 3, quizzes: 14 },
    { id: 4, name: "Emma Wilson", xp: 1000, avatar: null, streak: 2, quizzes: 12 },
    { id: 5, name: "David Lee", xp: 900, avatar: null, streak: 1, quizzes: 10 },
    { id: 6, name: "Lisa Anderson", xp: 800, avatar: null, streak: 2, quizzes: 9 },
    { id: 7, name: "James Smith", xp: 700, avatar: null, streak: 1, quizzes: 8 },
    { id: 8, name: "Sophia Garcia", xp: 600, avatar: null, streak: 1, quizzes: 7 },
    { id: 9, name: "William Taylor", xp: 500, avatar: null, streak: 1, quizzes: 6 },
    { id: 10, name: "Olivia Martinez", xp: 400, avatar: null, streak: 1, quizzes: 5 },
  ],
};

const Leaderboard = () => {
  const { user } = useAuth();

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Medal className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Medal className="h-5 w-5 text-amber-700" />;
      default:
        return <span className="text-sm font-medium">{rank}</span>;
    }
  };

  const renderLeaderboard = (data: typeof mockLeaderboardData.overall) => (
    <div className="space-y-4">
      {data.map((student, index) => (
        <div
          key={student.id}
          className={`flex items-center gap-4 p-4 rounded-lg border ${
            user?.name === student.name
              ? 'bg-quiz-primary/10 border-quiz-primary/20'
              : 'bg-card border-border'
          }`}
        >
          <div className="w-8 h-8 flex items-center justify-center">
            {getRankIcon(index + 1)}
          </div>
          
          <Avatar className="h-10 w-10">
            <AvatarImage src={student.avatar} alt={student.name} />
            <AvatarFallback className="bg-quiz-primary/20 text-quiz-primary">
              {student.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-medium">{student.name}</span>
              {index < 3 && (
                <span className="text-xs px-2 py-1 rounded-full bg-quiz-primary/10 text-quiz-primary">
                  Top {index + 1}
                </span>
              )}
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Trophy className="h-4 w-4 text-yellow-500" />
                <span>{student.xp} XP</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-blue-500" />
                <span>{student.quizzes} quizzes</span>
              </div>
              <div className="flex items-center gap-1">
                <Target className="h-4 w-4 text-green-500" />
                <span>{student.streak} day streak</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Leaderboard</h1>
        <p className="text-muted-foreground">
          See how you rank against other students
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Performers</CardTitle>
          <CardDescription>
            Compete with other students and climb the ranks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overall" className="space-y-4">
            <TabsList>
              <TabsTrigger value="overall">Overall</TabsTrigger>
              <TabsTrigger value="physics">Physics</TabsTrigger>
              <TabsTrigger value="chemistry">Chemistry</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overall" className="space-y-4">
              {renderLeaderboard(mockLeaderboardData.overall)}
            </TabsContent>
            
            <TabsContent value="physics" className="space-y-4">
              {renderLeaderboard(mockLeaderboardData.physics)}
            </TabsContent>
            
            <TabsContent value="chemistry" className="space-y-4">
              {renderLeaderboard(mockLeaderboardData.chemistry)}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default Leaderboard; 