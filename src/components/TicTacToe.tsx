import * as React from 'react';
import { useState, useEffect } from 'react';
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { useToast } from "../components/ui/use-toast";
import { Trophy } from 'lucide-react';

type Player = 'X' | 'O' | null;
type BoardState = Player[];

const TicTacToe: React.FC = () => {
  const { toast } = useToast();
  const [board, setBoard] = useState<BoardState>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState<boolean>(true);
  const [winner, setWinner] = useState<Player | 'Draw' | null>(null);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });

  const checkWinner = (squares: BoardState): Player | 'Draw' | null => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];

    // Check for winner
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }

    // Check for draw
    if (!squares.includes(null)) {
      return 'Draw';
    }

    return null;
  };

  const handleClick = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);

    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
      
      if (gameWinner === 'X' || gameWinner === 'O') {
        const newScores = {...scores};
        newScores[gameWinner] += 1;
        setScores(newScores);
        
        toast({
          title: `Player ${gameWinner} wins!`,
          description: "Great game!",
          duration: 3000,
        });
      } else if (gameWinner === 'Draw') {
        setScores({...scores, draws: scores.draws + 1});
        
        toast({
          title: "It's a draw!",
          description: "Try again!",
          duration: 3000,
        });
      }
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
  };

  const Square = ({ value, onClick }: { value: Player; onClick: () => void }) => (
    <button
      className="w-full h-24 bg-card hover:bg-accent/10 border border-border text-4xl font-bold transition-colors rounded-md"
      onClick={onClick}
    >
      {value && (
        <span className={value === 'X' ? 'text-quiz-primary' : 'text-quiz-accent'}>
          {value}
        </span>
      )}
    </button>
  );

  return (
    <div className="max-w-md mx-auto py-8">
      <Card className="shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl flex items-center justify-center">
            <Trophy size={24} className="mr-2 text-quiz-primary" />
            Tic Tac Toe
          </CardTitle>
          <div className="flex justify-center gap-4 mt-2 text-sm">
            <div className="bg-quiz-primary/10 px-3 py-1 rounded-full">
              Player X: {scores.X}
            </div>
            <div className="bg-quiz-accent/10 px-3 py-1 rounded-full">
              Player O: {scores.O}
            </div>
            <div className="bg-muted px-3 py-1 rounded-full">
              Draws: {scores.draws}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="text-center mb-2">
              {!winner ? (
                <p className="text-foreground/70">Next player: <span className={isXNext ? 'text-quiz-primary font-bold' : 'text-quiz-accent font-bold'}>{isXNext ? 'X' : 'O'}</span></p>
              ) : (
                <p className="text-foreground/70">
                  {winner === 'Draw' ? "It's a draw!" : `Winner: ${winner}`}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-4">
            {board.map((square, i) => (
              <Square key={i} value={square} onClick={() => handleClick(i)} />
            ))}
          </div>

          <Button 
            className="w-full"
            onClick={resetGame}
          >
            New Game
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default TicTacToe;
