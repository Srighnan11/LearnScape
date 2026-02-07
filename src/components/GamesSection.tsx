import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { useNavigate } from 'react-router-dom';
import { Gamepad2, Brain, Grid3X3 } from 'lucide-react';

const GamesSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold flex items-center">
          <Gamepad2 className="mr-2 text-quiz-primary" />
          Brain Games
        </h2>
        <Button variant="outline" size="sm">View All</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gamepad2 className="h-5 w-5 text-quiz-primary" />
              Tic Tac Toe
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Test your strategic thinking in this classic game of X's and O's.
            </p>
            <Button
              className="w-full"
              onClick={() => navigate('/games/tic-tac-toe')}
            >
              Play Now
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-quiz-primary" />
              Reaction Test
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Test your reflexes and reaction time in this quick-paced game.
            </p>
            <Button
              className="w-full"
              onClick={() => navigate('/games/reaction-test')}
            >
              Play Now
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Grid3X3 className="h-5 w-5 text-quiz-primary" />
              Sudoku
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Challenge your logical thinking with this classic number puzzle game.
            </p>
            <Button
              className="w-full"
              onClick={() => navigate('/games/sudoku')}
            >
              Play Now
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default GamesSection;
