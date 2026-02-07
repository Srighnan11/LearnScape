import * as React from 'react';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useToast } from '../components/ui/use-toast';
import { Timer } from 'lucide-react';

interface Cell {
  value: number | null;
  isFixed: boolean;
  isSelected: boolean;
  isHighlighted: boolean;
}

const SudokuGame: React.FC = () => {
  const { toast } = useToast();
  const [grid, setGrid] = useState<Cell[][]>([]);
  const [selectedCell, setSelectedCell] = useState<[number, number] | null>(null);
  const [time, setTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');

  // Initialize the grid
  useEffect(() => {
    generateNewPuzzle();
  }, [difficulty]);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const generateNewPuzzle = () => {
    // Create an empty grid
    const newGrid: Cell[][] = Array(9).fill(null).map(() =>
      Array(9).fill(null).map(() => ({
        value: null,
        isFixed: false,
        isSelected: false,
        isHighlighted: false
      }))
    );

    // Generate a solved puzzle
    solveSudoku(newGrid);

    // Remove numbers based on difficulty
    const cellsToRemove = difficulty === 'easy' ? 40 : difficulty === 'medium' ? 50 : 60;
    let removed = 0;

    while (removed < cellsToRemove) {
      const row = Math.floor(Math.random() * 9);
      const col = Math.floor(Math.random() * 9);
      if (newGrid[row][col].value !== null) {
        newGrid[row][col].value = null;
        newGrid[row][col].isFixed = false;
        removed++;
      }
    }

    setGrid(newGrid);
    setTime(0);
    setIsPlaying(true);
  };

  const solveSudoku = (grid: Cell[][]): boolean => {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (grid[row][col].value === null) {
          for (let num = 1; num <= 9; num++) {
            if (isValid(grid, row, col, num)) {
              grid[row][col].value = num;
              if (solveSudoku(grid)) return true;
              grid[row][col].value = null;
            }
          }
          return false;
        }
      }
    }
    return true;
  };

  const isValid = (grid: Cell[][], row: number, col: number, num: number): boolean => {
    // Check row
    for (let x = 0; x < 9; x++) {
      if (grid[row][x].value === num) return false;
    }

    // Check column
    for (let x = 0; x < 9; x++) {
      if (grid[x][col].value === num) return false;
    }

    // Check 3x3 box
    const startRow = Math.floor(row / 3) * 3;
    const startCol = Math.floor(col / 3) * 3;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (grid[startRow + i][startCol + j].value === num) return false;
      }
    }

    return true;
  };

  const handleCellClick = (row: number, col: number) => {
    if (grid[row][col].isFixed) return;

    const newGrid = grid.map(row => row.map(cell => ({
      ...cell,
      isSelected: false,
      isHighlighted: false
    })));

    newGrid[row][col].isSelected = true;
    setSelectedCell([row, col]);
    setGrid(newGrid);
  };

  const handleNumberInput = (num: number) => {
    if (!selectedCell) return;

    const [row, col] = selectedCell;
    if (grid[row][col].isFixed) return;

    const newGrid = [...grid];
    newGrid[row][col].value = num;
    setGrid(newGrid);

    // Check if the puzzle is complete
    if (isPuzzleComplete()) {
      setIsPlaying(false);
      toast({
        title: "Congratulations!",
        description: `You solved the puzzle in ${formatTime(time)}!`,
        duration: 5000,
      });
    }
  };

  const isPuzzleComplete = (): boolean => {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (grid[row][col].value === null) return false;
        if (!isValid(grid, row, col, grid[row][col].value!)) return false;
      }
    }
    return true;
  };

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Sudoku</CardTitle>
          <div className="flex items-center gap-2">
            <Timer className="h-5 w-5" />
            <span>{formatTime(time)}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant={difficulty === 'easy' ? 'default' : 'outline'}
            onClick={() => setDifficulty('easy')}
          >
            Easy
          </Button>
          <Button
            variant={difficulty === 'medium' ? 'default' : 'outline'}
            onClick={() => setDifficulty('medium')}
          >
            Medium
          </Button>
          <Button
            variant={difficulty === 'hard' ? 'default' : 'outline'}
            onClick={() => setDifficulty('hard')}
          >
            Hard
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-9 gap-1 mb-4">
          {grid.map((row, rowIndex) => (
            row.map((cell, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`
                  aspect-square border border-border flex items-center justify-center text-lg font-medium
                  ${cell.isSelected ? 'bg-primary/20' : ''}
                  ${cell.isHighlighted ? 'bg-muted' : ''}
                  ${(rowIndex + 1) % 3 === 0 && rowIndex !== 8 ? 'border-b-2' : ''}
                  ${(colIndex + 1) % 3 === 0 && colIndex !== 8 ? 'border-r-2' : ''}
                  ${cell.isFixed ? 'text-foreground' : 'text-primary'}
                `}
                onClick={() => handleCellClick(rowIndex, colIndex)}
              >
                {cell.value}
              </div>
            ))
          ))}
        </div>
        <div className="grid grid-cols-9 gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
            <Button
              key={num}
              variant="outline"
              className="aspect-square"
              onClick={() => handleNumberInput(num)}
            >
              {num}
            </Button>
          ))}
        </div>
        <div className="flex justify-end mt-4">
          <Button onClick={generateNewPuzzle}>
            New Game
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default SudokuGame; 