import * as React from 'react';
import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Badge } from "../components/ui/badge";
import { Trophy, Star, Target, Check, X, ArrowLeft, ArrowRight } from 'lucide-react';
import { Question } from '../data/quizData';
import { getLevelByXP, calculateProgress } from '../config/levels';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../components/ui/use-toast';

// Physics animation components
const ProjectileMotionAnimation = () => (
  <div className="w-full h-32 relative overflow-hidden">
    <div className="absolute bottom-0 left-0 w-full h-2 bg-gray-300"></div>
    <div className="absolute bottom-0 left-0 w-4 h-4 bg-red-500 rounded-full animate-projectile">
      <style jsx>{`
        @keyframes projectile {
          0% { transform: translate(0, 0); }
          50% { transform: translate(200px, -100px); }
          100% { transform: translate(400px, 0); }
        }
        .animate-projectile {
          animation: projectile 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  </div>
);

const ForceAnimation = () => (
  <div className="w-full h-32 relative">
    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-16 h-8 bg-gray-400 rounded"></div>
    <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 w-4 h-16 bg-blue-500 animate-force">
      <style jsx>{`
        @keyframes force {
          0%, 100% { transform: translate(-50%, 0) scaleY(1); }
          50% { transform: translate(-50%, 0) scaleY(0.7); }
        }
        .animate-force {
          animation: force 1.5s ease-in-out infinite;
          transform-origin: center bottom;
        }
      `}</style>
    </div>
  </div>
);

const VelocityAnimation = () => (
  <div className="w-full h-32 relative overflow-hidden">
    <div className="absolute bottom-0 left-0 w-full h-2 bg-gray-300"></div>
    <div className="absolute bottom-0 left-0 w-4 h-4 bg-green-500 rounded-full animate-velocity">
      <style jsx>{`
        @keyframes velocity {
          0% { transform: translateX(0); }
          100% { transform: translateX(400px); }
        }
        .animate-velocity {
          animation: velocity 1s linear infinite;
        }
      `}</style>
    </div>
    <div className="absolute bottom-0 left-0 w-4 h-4 bg-blue-500 rounded-full animate-velocity" style={{ animationDelay: '0.3s' }}></div>
  </div>
);

const CircularMotionAnimation = () => (
  <div className="w-full h-32 relative">
    <div className="absolute top-1/2 left-1/2 w-8 h-8 bg-yellow-400 rounded-full animate-circular">
      <style jsx>{`
        @keyframes circular {
          0% { transform: translate(-50%, -50%) rotate(0deg) translateX(50px) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg) translateX(50px) rotate(-360deg); }
        }
        .animate-circular {
          animation: circular 3s linear infinite;
        }
      `}</style>
    </div>
  </div>
);

const getPhysicsAnimation = (question: Question) => {
  const lowerCaseQuestion = question.question.toLowerCase();
  
  if (lowerCaseQuestion.includes('projectile') || lowerCaseQuestion.includes('trajectory')) {
    return <ProjectileMotionAnimation />;
  }
  if (lowerCaseQuestion.includes('force') || lowerCaseQuestion.includes('friction')) {
    return <ForceAnimation />;
  }
  if (lowerCaseQuestion.includes('velocity') || lowerCaseQuestion.includes('speed')) {
    return <VelocityAnimation />;
  }
  if (lowerCaseQuestion.includes('circular') || lowerCaseQuestion.includes('rotation')) {
    return <CircularMotionAnimation />;
  }
  return null;
};

interface QuizCardProps {
  question: Question;
  onAnswer: (isCorrect: boolean) => void;
  currentXP: number;
  onXPUpdate: (newXP: number) => void;
  isLastQuestion: boolean;
  onBack: () => void;
  onNext: () => void;
}

const QuizCard: React.FC<QuizCardProps> = ({
  question,
  onAnswer,
  currentXP,
  onXPUpdate,
  isLastQuestion,
  onBack,
  onNext
}) => {
  const { toast } = useToast();
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isChecked, setIsChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [currentLevel, setCurrentLevel] = useState(getLevelByXP(currentXP));
  const animationContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedAnswer(null);
    setIsChecked(false);
    setIsCorrect(null);
    setShowExplanation(false);
    setCurrentLevel(getLevelByXP(currentXP));
  }, [question, currentXP]);

  const handleAnswerSelect = (answer: string) => {
    if (isChecked) return;
    setSelectedAnswer(answer);
  };

  const handleCheckAnswer = () => {
    if (!selectedAnswer) {
      toast({
        title: "No Answer Selected",
        description: "Please select an answer before checking.",
        duration: 2000,
      });
      return;
    }

    const correct = selectedAnswer === question.correctAnswer;
    setIsCorrect(correct);
    setIsChecked(true);
    setShowExplanation(true);

    if (correct) {
      const newXP = currentXP + (question.difficulty === 'easy' ? 10 : question.difficulty === 'medium' ? 20 : 30);
      onXPUpdate(newXP);
      onAnswer(true);
    } else {
      onAnswer(false);
    }
  };

  const handleNextQuestion = () => {
    if (!isChecked) return;
    setShowExplanation(false);
    onNext();
  };

  // Check if this is a physics question
  const isPhysicsQuestion = question.subject === 'physics';
  const physicsAnimation = isPhysicsQuestion ? getPhysicsAnimation(question) : null;

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-center mb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={onBack}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-sm">
              {question.difficulty}
            </Badge>
            <Badge variant="outline" className="text-sm">
              {question.type}
            </Badge>
          </div>
        </div>
        <CardTitle className="text-xl font-semibold mb-2">
          {question.question}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid gap-2">
            {question.options.map((option, index) => (
              <Button
                key={index}
                variant={selectedAnswer === option ? "default" : "outline"}
                className={`justify-start text-left h-auto py-3 px-4 ${
                  isChecked
                    ? option === question.correctAnswer
                      ? "bg-green-100 hover:bg-green-100 border-green-200"
                      : selectedAnswer === option
                      ? "bg-red-100 hover:bg-red-100 border-red-200"
                      : ""
                    : ""
                }`}
                onClick={() => handleAnswerSelect(option)}
              >
                <div className="flex items-center gap-2">
                  {isChecked && (
                    <>
                      {option === question.correctAnswer ? (
                        <Check className="h-4 w-4 text-green-500" />
                      ) : selectedAnswer === option ? (
                        <X className="h-4 w-4 text-red-500" />
                      ) : null}
                    </>
                  )}
                  <span>{option}</span>
                </div>
              </Button>
            ))}
          </div>

          {!isChecked ? (
            <Button
              className="w-full"
              onClick={handleCheckAnswer}
              disabled={!selectedAnswer}
            >
              Check Answer
            </Button>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-muted">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant={isCorrect ? "success" : "destructive"}>
                    {isCorrect ? "Correct!" : "Incorrect"}
                  </Badge>
                </div>
                <p className="text-sm">{question.explanation}</p>
              </div>
              <div className="flex justify-between gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={onBack}
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button
                  className="flex-1"
                  onClick={handleNextQuestion}
                  disabled={!isChecked}
                >
                  {isLastQuestion ? "Finish Quiz" : "Next Question"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default QuizCard;