import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { subjects } from '../data/subjects';
import { Badge } from '../components/ui/badge';

const QuizPage: React.FC = () => {
  const { subjectId, chapterId } = useParams<{ subjectId: string; chapterId: string }>();
  const navigate = useNavigate();
  
  const subject = subjects.find(s => s.id === subjectId);
  const chapter = subject?.chapters.find(c => c.id === chapterId);
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  
  if (!subject || !chapter) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Quiz not found</h1>
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => navigate('/')}
          >
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  const currentQuestion = chapter.quiz.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === chapter.quiz.questions.length - 1;

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
    
    if (answerIndex === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      // Quiz completed
      navigate(`/subject/${subjectId}/chapter/${chapterId}`, {
        state: { score, totalQuestions: chapter.quiz.questions.length }
      });
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-8">
        <Button
          variant="outline"
          onClick={() => navigate(`/subject/${subjectId}/chapter/${chapterId}`)}
          className="mb-6"
        >
          ← Back to Chapter
        </Button>

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Quiz: {chapter.title}</h1>
          <p className="text-muted-foreground">
            Question {currentQuestionIndex + 1} of {chapter.quiz.questions.length}
          </p>
        </div>

        <Card className="mb-8 bg-card">
          <CardContent className="pt-6">
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold">{currentQuestion.question}</h2>
              
              <div className="space-y-3">
                {currentQuestion.options.map((option, index) => (
                  <Button
                    key={index}
                    variant={selectedAnswer === index ? 
                      (index === currentQuestion.correctAnswer ? "success" : "destructive") : 
                      "outline"}
                    className="w-full justify-start"
                    onClick={() => handleAnswer(index)}
                    disabled={selectedAnswer !== null}
                  >
                    {option}
                  </Button>
                ))}
              </div>

              {showExplanation && (
                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <p className="font-semibold mb-2">
                    {selectedAnswer === currentQuestion.correctAnswer ? 
                      "Correct!" : "Incorrect"}
                  </p>
                  <p>{currentQuestion.explanation}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-between items-center">
          <div className="text-lg">
            Score: {score}/{chapter.quiz.questions.length}
          </div>
          <Button
            onClick={handleNextQuestion}
            disabled={selectedAnswer === null}
          >
            {isLastQuestion ? "Finish Quiz" : "Next Question"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuizPage;