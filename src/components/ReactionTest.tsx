import * as React from 'react';
import { useState, useEffect, useRef } from 'react';
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Zap, RotateCcw, Trophy } from 'lucide-react';

type GameState = 'waiting' | 'ready' | 'clicking' | 'results';

const ReactionTest: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('waiting');
  const [startTime, setStartTime] = useState<number>(0);
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [bestTime, setBestTime] = useState<number | null>(null);
  const [countdown, setCountdown] = useState<number>(3);
  const timeoutRef = useRef<number | null>(null);

  const startGame = () => {
    setGameState('ready');
    setCountdown(3);
    
    const countdownInterval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(countdownInterval);
          prepareTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const prepareTest = () => {
    // Random delay between 1-5 seconds
    const delay = Math.floor(Math.random() * 4000) + 1000;
    
    timeoutRef.current = window.setTimeout(() => {
      setGameState('clicking');
      setStartTime(Date.now());
    }, delay);
  };

  const handleClick = () => {
    if (gameState === 'waiting') {
      startGame();
    } else if (gameState === 'ready') {
      // Clicked too early
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      setGameState('waiting');
      setReactionTime(null);
    } else if (gameState === 'clicking') {
      const endTime = Date.now();
      const time = endTime - startTime;
      setReactionTime(time);
      
      if (bestTime === null || time < bestTime) {
        setBestTime(time);
      }
      
      setGameState('results');
    } else if (gameState === 'results') {
      setGameState('waiting');
      setReactionTime(null);
    }
  };

  const getButtonColor = () => {
    switch (gameState) {
      case 'waiting':
        return 'bg-quiz-primary hover:bg-quiz-primary/90';
      case 'ready':
        return 'bg-amber-500 hover:bg-amber-600';
      case 'clicking':
        return 'bg-quiz-correct hover:bg-quiz-correct/90';
      case 'results':
        return 'bg-quiz-secondary hover:bg-quiz-secondary/90';
      default:
        return 'bg-quiz-primary hover:bg-quiz-primary/90';
    }
  };

  const getButtonText = () => {
    switch (gameState) {
      case 'waiting':
        return 'Start Test';
      case 'ready':
        return `Get Ready... ${countdown}`;
      case 'clicking':
        return 'Click Now!';
      case 'results':
        return 'Try Again';
      default:
        return 'Start Test';
    }
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="max-w-md mx-auto py-8">
      <Card className="shadow-lg overflow-hidden">
        <CardHeader className="text-center bg-gradient-to-r from-quiz-primary to-quiz-secondary">
          <CardTitle className="text-2xl text-white flex items-center justify-center">
            <Zap size={24} className="mr-2" />
            Reaction Time Test
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8">
          <div className="text-center mb-8">
            <p className="text-foreground/70 mb-1">
              Test your reaction time by clicking as soon as the color changes to green
            </p>
            {bestTime && (
              <div className="mt-4 flex items-center justify-center">
                <Trophy size={16} className="mr-1 text-amber-500" />
                <span className="font-semibold">Best Time: {bestTime} ms</span>
              </div>
            )}
            {reactionTime && (
              <div className="mt-2">
                <span className="text-2xl font-bold">{reactionTime} ms</span>
                <p className="text-sm text-muted-foreground mt-1">
                  {reactionTime < 200 
                    ? "Incredible reflexes!" 
                    : reactionTime < 300 
                      ? "Great job!" 
                      : reactionTime < 400 
                        ? "Good reflexes!" 
                        : "Keep practicing!"}
                </p>
              </div>
            )}
          </div>
          
          <button
            className={`w-full h-40 rounded-lg transition-colors duration-300 flex items-center justify-center text-white font-bold text-xl ${getButtonColor()}`}
            onClick={handleClick}
          >
            <span className="flex items-center">
              {gameState === 'clicking' ? <Zap size={24} className="mr-2 animate-pulse" /> : null}
              {getButtonText()}
            </span>
          </button>
          
          {gameState === 'ready' && (
            <p className="text-center mt-4 text-amber-500 font-semibold">
              Wait for green! Don't click too early.
            </p>
          )}
          
          <div className="mt-6 flex justify-center">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => {
                setBestTime(null);
                setReactionTime(null);
                setGameState('waiting');
                if (timeoutRef.current) {
                  clearTimeout(timeoutRef.current);
                }
              }}
              className="flex items-center gap-1"
            >
              <RotateCcw size={14} />
              Reset Stats
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReactionTest;
