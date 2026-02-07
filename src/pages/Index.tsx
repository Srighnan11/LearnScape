import * as React from 'react';
import { useState } from 'react';
import { useToast } from "../components/ui/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Trophy, Medal, Zap, Crown, Star, Home, Target, BarChart } from 'lucide-react';
import SubjectSelection from '../components/SubjectSelection';
import QuizCard from '../components/QuizCard';
import GamesSection from '../components/GamesSection';
import { getQuestionsBySubject, Subject, Question } from '../data/quizData';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { useAuth } from '../contexts/AuthContext';

const Index = () => {
  const { toast } = useToast();
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizScore, setQuizScore] = useState<{ score: number; total: number } | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleSelectSubject = (subject: Subject) => {
    navigate(`/quiz/${subject.id}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {!selectedSubject && !quizScore && (
        <>
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-quiz-primary to-quiz-dark bg-clip-text text-transparent">
              BTR Bites: Knowledge Hub
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Elevate your exam preparation with interactive quizzes, instant feedback, and gamified learning. Select a subject to begin!
            </p>
          </div>
      
          <div className="mb-10">
            <h2 className="text-xl font-semibold mb-4">Choose Your Subject</h2>
            <SubjectSelection 
              onSelectSubject={handleSelectSubject} 
              selectedSubject={selectedSubject}
            />
          </div>
          
          <GamesSection />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="animate-pulse-scale">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center">
                  <Trophy size={18} className="mr-2 text-amber-500" />
                  Leaderboard
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <span className="w-5 h-5 rounded-full bg-quiz-primary flex items-center justify-center text-white text-xs mr-2">1</span>
                      <span className="font-medium">Rahul S.</span>
                    </div>
                    <span className="font-semibold">850 XP</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <span className="w-5 h-5 rounded-full bg-gray-400 flex items-center justify-center text-white text-xs mr-2">2</span>
                      <span className="font-medium">Priya K.</span>
                    </div>
                    <span className="font-semibold">720 XP</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <span className="w-5 h-5 rounded-full bg-amber-700 flex items-center justify-center text-white text-xs mr-2">3</span>
                      <span className="font-medium">Amit R.</span>
                    </div>
                    <span className="font-semibold">680 XP</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center">
                  <Zap size={18} className="mr-2 text-quiz-primary" />
                  Daily Streak
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-2">
                  <span className="text-3xl font-bold">7</span>
                  <p className="text-sm text-muted-foreground">days</p>
                  <div className="flex justify-center space-x-1 mt-2">
                    {[...Array(7)].map((_, i) => (
                      <div 
                        key={i} 
                        className="w-3 h-3 rounded-full bg-quiz-primary"
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center">
                  <Medal size={18} className="mr-2 text-green-500" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-center space-x-3 py-2">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                      <Star size={20} className="text-amber-500" />
                    </div>
                    <span className="text-xs mt-1">Pro</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <Zap size={20} className="text-blue-500" />
                    </div>
                    <span className="text-xs mt-1">Fast</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                      <Crown size={20} className="text-purple-500" />
                    </div>
                    <span className="text-xs mt-1">King</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center">
                  <Crown size={18} className="mr-2 text-amber-500" />
                  Your Stats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2 py-2">
                  <div className="text-center">
                    <span className="text-lg font-bold block">12</span>
                    <span className="text-xs text-muted-foreground">Quizzes</span>
                  </div>
                  <div className="text-center">
                    <span className="text-lg font-bold block">85%</span>
                    <span className="text-xs text-muted-foreground">Accuracy</span>
                  </div>
                  <div className="text-center">
                    <span className="text-lg font-bold block">210</span>
                    <span className="text-xs text-muted-foreground">Points</span>
                  </div>
                  <div className="text-center">
                    <span className="text-lg font-bold block">3</span>
                    <span className="text-xs text-muted-foreground">Badges</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
};

export default Index;
