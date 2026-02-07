import * as React from 'react';
import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getLevelByXP } from '../config/levels';
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Target, Timer, Trophy, ArrowLeft } from 'lucide-react';
import NavBar from '../components/NavBar';
import { Link } from 'react-router-dom';

interface GameState {
  isPlaying: boolean;
  isWaiting: boolean;
  startTime: number | null;
  reactionTime: number | null;
  bestTime: number | null;
  averageTime: number | null;
  attempts: number;
  difficulty: 'easy' | 'medium' | 'hard';
  targetSize: number;
  targetColor: string;
  distractions: boolean;
}

const ReactionTestPage: React.FC = () => {
  const { user } = useAuth();
  const userLevel = getLevelByXP(user?.xp || 0);
  const [gameState, setGameState] = useState<GameState>({
    isPlaying: false,
    isWaiting: false,
    startTime: null,
    reactionTime: null,
    bestTime: null,
    averageTime: null,
    attempts: 0,
    difficulty: userLevel.level <= 2 ? 'easy' : userLevel.level <= 4 ? 'medium' : 'hard',
    targetSize: userLevel.level <= 2 ? 100 : userLevel.level <= 4 ? 80 : 60,
    targetColor: '#4CAF50',
    distractions: userLevel.level >= 3
  });

  const startGame = () => {
    setGameState(prev => ({
      ...prev,
      isPlaying: true,
      isWaiting: true,
      startTime: null,
      reactionTime: null,
      attempts: 0,
      bestTime: null,
      averageTime: null
    }));
    scheduleNextTarget();
  };

  const scheduleNextTarget = () => {
    const delay = getRandomDelay();
    setTimeout(() => {
      setGameState(prev => ({
        ...prev,
        isWaiting: false,
        startTime: Date.now()
      }));
    }, delay);
  };

  const getRandomDelay = () => {
    switch (gameState.difficulty) {
      case 'easy':
        return Math.random() * 2000 + 1000; // 1-3 seconds
      case 'medium':
        return Math.random() * 1500 + 500; // 0.5-2 seconds
      case 'hard':
        return Math.random() * 1000 + 200; // 0.2-1.2 seconds
      default:
        return 2000;
    }
  };

  const handleClick = () => {
    if (!gameState.isPlaying || gameState.isWaiting) return;

    const endTime = Date.now();
    const reactionTime = endTime - (gameState.startTime || 0);

    setGameState(prev => {
      const newAttempts = prev.attempts + 1;
      const newBestTime = !prev.bestTime || reactionTime < prev.bestTime
        ? reactionTime
        : prev.bestTime;
      const newAverageTime = prev.averageTime
        ? (prev.averageTime * prev.attempts + reactionTime) / newAttempts
        : reactionTime;

      return {
        ...prev,
        reactionTime,
        bestTime: newBestTime,
        averageTime: newAverageTime,
        attempts: newAttempts,
        isWaiting: true
      };
    });

    scheduleNextTarget();
  };

  const stopGame = () => {
    setGameState(prev => ({
      ...prev,
      isPlaying: false,
      isWaiting: false
    }));
  };

  const getDifficultyColor = () => {
    switch (gameState.difficulty) {
      case 'easy':
        return 'text-green-500';
      case 'medium':
        return 'text-yellow-500';
      case 'hard':
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <main className="min-h-screen flex flex-col">
      <NavBar />
      
      <div className="container mx-auto px-4 py-8 flex-grow">
        <div className="mb-6">
          <Button variant="ghost" size="sm" asChild className="flex items-center text-quiz-primary">
            <Link to="/">
              <ArrowLeft size={16} className="mr-1" />
              Back to Home
            </Link>
          </Button>
        </div>
        
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-quiz-primary to-quiz-dark bg-clip-text text-transparent">
            Reaction Time Test
          </h1>
          <p className="text-foreground/70 mt-2 max-w-lg mx-auto">
            Test your reflexes and improve your reaction time. Quick responses are essential for competitive exams and everyday success!
          </p>
        </div>

        <Card className="max-w-md mx-auto">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Reaction Test</CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant={gameState.difficulty === 'easy' ? 'default' : 
                              gameState.difficulty === 'medium' ? 'secondary' : 'destructive'}>
                  {gameState.difficulty}
                </Badge>
                <Badge variant="outline">Level {userLevel.level}</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col items-center gap-4">
              <div className="text-center space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <Target className="h-5 w-5 text-blue-500" />
                  <p className="text-lg font-semibold">
                    {gameState.isPlaying
                      ? gameState.isWaiting
                        ? 'Wait for the target...'
                        : 'Click now!'
                      : 'Click Start to begin'}
                  </p>
                </div>
                {gameState.reactionTime && (
                  <div className="flex items-center justify-center gap-2">
                    <Timer className="h-5 w-5 text-green-500" />
                    <p className="text-lg font-semibold">
                      Reaction time: {gameState.reactionTime}ms
                    </p>
                  </div>
                )}
              </div>

              <div
                className={`rounded-full cursor-pointer transition-all duration-200 ${
                  gameState.isPlaying && !gameState.isWaiting
                    ? 'bg-green-500 hover:bg-green-600'
                    : 'bg-gray-300'
                }`}
                style={{
                  width: gameState.targetSize,
                  height: gameState.targetSize
                }}
                onClick={handleClick}
              />

              {gameState.distractions && gameState.isPlaying && (
                <div className="absolute inset-0 pointer-events-none">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute rounded-full bg-gray-200"
                      style={{
                        width: Math.random() * 50 + 20,
                        height: Math.random() * 50 + 20,
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animation: `float ${Math.random() * 2 + 1}s infinite ease-in-out`
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-muted">
                <div className="flex items-center gap-2 mb-2">
                  <Trophy className="h-4 w-4 text-yellow-500" />
                  <span className="font-medium">Best Time</span>
                </div>
                <p className="text-2xl font-bold">
                  {gameState.bestTime ? `${gameState.bestTime}ms` : '-'}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-muted">
                <div className="flex items-center gap-2 mb-2">
                  <Timer className="h-4 w-4 text-blue-500" />
                  <span className="font-medium">Average Time</span>
                </div>
                <p className="text-2xl font-bold">
                  {gameState.averageTime ? `${Math.round(gameState.averageTime)}ms` : '-'}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                className="flex-1"
                onClick={gameState.isPlaying ? stopGame : startGame}
              >
                {gameState.isPlaying ? 'Stop' : 'Start'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <footer className="bg-white border-t border-border py-4">
        <div className="container mx-auto px-4 text-center text-sm text-foreground/60">
          <p>© 2023 BTR Bites. All rights reserved.</p>
          <p className="mt-1">Designed for students preparing for competitive exams.</p>
        </div>
      </footer>
    </main>
  );
};

export default ReactionTestPage;
