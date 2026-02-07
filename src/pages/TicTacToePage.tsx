import * as React from 'react';
import { useState, useEffect } from 'react';
import NavBar from '../components/NavBar';
import { useAuth } from '../contexts/AuthContext';
import { getLevelByXP } from '../config/levels';
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Trophy, Target, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

interface GameState {
  board: (string | null)[];
  currentPlayer: 'X' | 'O';
  winner: string | null;
  isGameOver: boolean;
  aiDifficulty: 'easy' | 'medium' | 'hard';
}

const TicTacToePage: React.FC = () => {
  const { user } = useAuth();
  const userLevel = getLevelByXP(user?.xp || 0);
  const [gameState, setGameState] = useState<GameState>({
    board: Array(9).fill(null),
    currentPlayer: 'X',
    winner: null,
    isGameOver: false,
    aiDifficulty: userLevel.level <= 2 ? 'easy' : userLevel.level <= 4 ? 'medium' : 'hard'
  });

  const calculateWinner = (squares: (string | null)[]): string | null => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (const [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const isBoardFull = (squares: (string | null)[]): boolean => {
    return squares.every(square => square !== null);
  };

  const getAIMove = (squares: (string | null)[]): number => {
    switch (gameState.aiDifficulty) {
      case 'easy':
        // Random move
        const emptySquares = squares
          .map((square, index) => square === null ? index : -1)
          .filter(index => index !== -1);
        return emptySquares[Math.floor(Math.random() * emptySquares.length)];
      
      case 'medium':
        // 70% chance of making a smart move, 30% chance of random move
        if (Math.random() < 0.7) {
          return getSmartMove(squares);
        }
        return getRandomMove(squares);
      
      case 'hard':
        // Always make smart moves
        return getSmartMove(squares);
      
      default:
        return getRandomMove(squares);
    }
  };

  const getSmartMove = (squares: (string | null)[]): number => {
    // Check for winning move
    for (let i = 0; i < 9; i++) {
      if (squares[i] === null) {
        const newSquares = [...squares];
        newSquares[i] = 'O';
        if (calculateWinner(newSquares) === 'O') {
          return i;
        }
      }
    }

    // Block opponent's winning move
    for (let i = 0; i < 9; i++) {
      if (squares[i] === null) {
        const newSquares = [...squares];
        newSquares[i] = 'X';
        if (calculateWinner(newSquares) === 'X') {
          return i;
        }
      }
    }

    // Take center if available
    if (squares[4] === null) {
      return 4;
    }

    // Take corners
    const corners = [0, 2, 6, 8];
    const availableCorners = corners.filter(i => squares[i] === null);
    if (availableCorners.length > 0) {
      return availableCorners[Math.floor(Math.random() * availableCorners.length)];
    }

    // Take any available space
    return getRandomMove(squares);
  };

  const getRandomMove = (squares: (string | null)[]): number => {
    const emptySquares = squares
      .map((square, index) => square === null ? index : -1)
      .filter(index => index !== -1);
    return emptySquares[Math.floor(Math.random() * emptySquares.length)];
  };

  const handleClick = (index: number) => {
    if (gameState.isGameOver || gameState.board[index] !== null) return;

    const newBoard = [...gameState.board];
    newBoard[index] = gameState.currentPlayer;

    const winner = calculateWinner(newBoard);
    const isGameOver = winner !== null || isBoardFull(newBoard);

    setGameState(prev => ({
      ...prev,
      board: newBoard,
      currentPlayer: prev.currentPlayer === 'X' ? 'O' : 'X',
      winner,
      isGameOver
    }));
  };

  useEffect(() => {
    if (gameState.currentPlayer === 'O' && !gameState.isGameOver) {
      const timer = setTimeout(() => {
        const aiMove = getAIMove(gameState.board);
        handleClick(aiMove);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [gameState.currentPlayer, gameState.isGameOver]);

  const resetGame = () => {
    setGameState({
      board: Array(9).fill(null),
      currentPlayer: 'X',
      winner: null,
      isGameOver: false,
      aiDifficulty: userLevel.level <= 2 ? 'easy' : userLevel.level <= 4 ? 'medium' : 'hard'
    });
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
            Tic Tac Toe Challenge
          </h1>
          <p className="text-foreground/70 mt-2 max-w-lg mx-auto">
            Challenge yourself or a friend to a game of Tic Tac Toe. Improve your strategic thinking while having fun!
          </p>
        </div>

        <Card className="max-w-md mx-auto">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Tic Tac Toe</CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant={gameState.aiDifficulty === 'easy' ? 'default' : 
                              gameState.aiDifficulty === 'medium' ? 'secondary' : 'destructive'}>
                  {gameState.aiDifficulty}
                </Badge>
                <Badge variant="outline">Level {userLevel.level}</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              {gameState.board.map((square, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="h-24 text-4xl font-bold"
                  onClick={() => handleClick(index)}
                  disabled={gameState.isGameOver || square !== null}
                >
                  {square}
                </Button>
              ))}
            </div>

            <div className="text-center space-y-2">
              {gameState.winner ? (
                <div className="flex items-center justify-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-500" />
                  <p className="text-lg font-semibold">
                    {gameState.winner === 'X' ? 'You won!' : 'AI won!'}
                  </p>
                </div>
              ) : isBoardFull(gameState.board) ? (
                <p className="text-lg font-semibold">It's a draw!</p>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <Target className="h-5 w-5 text-blue-500" />
                  <p className="text-lg font-semibold">
                    {gameState.currentPlayer === 'X' ? 'Your turn' : 'AI thinking...'}
                  </p>
                </div>
              )}
            </div>

            <Button className="w-full" onClick={resetGame}>
              New Game
            </Button>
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

export default TicTacToePage;
