import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import NavBar from '@/components/NavBar';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const subjects = [
    {
      id: 'physics',
      title: 'Physics',
      description: 'Test your knowledge of physics concepts and formulas',
      icon: '⚡'
    },
    {
      id: 'chemistry',
      title: 'Chemistry',
      description: 'Explore chemical reactions and atomic structures',
      icon: '🧪'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Welcome to Quiz Quest</h1>
          <p className="text-xl text-muted-foreground">
            Test your knowledge and earn XP in various subjects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject) => (
            <Card key={subject.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">{subject.icon}</span>
                  {subject.title}
                </CardTitle>
                <CardDescription>{subject.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  className="w-full"
                  onClick={() => navigate(`/quiz/${subject.id}`)}
                >
                  Start Quiz
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {!user && (
          <div className="mt-12 text-center">
            <p className="text-lg mb-4">Sign in to track your progress and compete on the leaderboard!</p>
            <div className="flex gap-4 justify-center">
              <Button onClick={() => navigate('/login')}>Sign In</Button>
              <Button variant="outline" onClick={() => navigate('/register')}>
                Register
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default HomePage; 