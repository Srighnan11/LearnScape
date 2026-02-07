import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './contexts/AuthContext';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import SubjectPage from './pages/SubjectPage';
import ChapterPage from './pages/ChapterPage';
import QuizPage from './pages/QuizPage';
import TicTacToePage from './pages/TicTacToePage';
import ReactionTestPage from './pages/ReactionTestPage';
import SudokuPage from './pages/SudokuPage';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Leaderboard from './pages/Leaderboard';
import ProtectedRoute from './components/ProtectedRoute';

const queryClient = new QueryClient();

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <AuthProvider>
          <div className="min-h-screen bg-background flex flex-col">
            <NavBar />
            <main className="container mx-auto px-4 py-8 flex-grow pt-16">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/subject/:subjectId" element={<SubjectPage />} />
                <Route path="/subject/:subjectId/chapter/:chapterId" element={<ChapterPage />} />
                <Route path="/subject/:subjectId/chapter/:chapterId/quiz" element={<QuizPage />} />
                <Route path="/games/tic-tac-toe" element={<TicTacToePage />} />
                <Route path="/games/reaction-test" element={<ReactionTestPage />} />
                <Route path="/games/sudoku" element={<SudokuPage />} />
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </AuthProvider>
      </Router>
    </QueryClientProvider>
  );
};

export default App;
