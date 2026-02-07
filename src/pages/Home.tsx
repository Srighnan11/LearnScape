import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Target, Trophy, BarChart, Brain, Award, X, Timer, Grid, Beaker, Car, Calculator, Atom, Globe, Waves, Heart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { subjects } from '../data/subjects';
import { Folder } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="flex-grow">
      {/* Hero Image Section */}
      <div className="w-full h-64 md:h-96 relative mb-8 overflow-hidden">
        <img 
          src="https://static.vecteezy.com/system/resources/previews/053/226/569/non_2x/setup-scene-a-gamer-sitting-at-a-desk-with-a-dualmonitor-setup-displaying-a-popular-game-and-a-streaming-interface-the-room-has-gaming-posters-on-the-wall-and-led-lights-vector.jpg"
          alt="Learning through programming"
          className="w-full h-full object-cover object-center"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.onerror = null;
            target.src = '/placeholder-hero.jpg';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6 md:p-12">
          <div className="max-w-4xl">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
              {user ? `Welcome back, ${user.name}!` : 'Welcome to Quiz Quest'}
            </h1>
            <p className="text-gray-200 text-lg md:text-xl">
              {user 
                ? 'Continue your programming learning journey with interactive quizzes'
                : 'Learn programming through interactive quizzes and challenges'}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4">
        {user ? (
          <>
            {/* Stats and Achievements Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {/* Stats Card */}
              <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                    <BarChart className="h-5 w-5" />
                    Your Stats
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Quizzes Completed</span>
                      <span className="font-medium text-indigo-600 dark:text-indigo-400">12</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Average Score</span>
                      <span className="font-medium text-indigo-600 dark:text-indigo-400">85%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Current Streak</span>
                      <span className="font-medium text-indigo-600 dark:text-indigo-400">5 days</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Achievements Card */}
              <Card className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
                    <Award className="h-5 w-5" />
                    Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Master of Physics</span>
                      <span className="font-medium text-yellow-500">⭐</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Quick Learner</span>
                      <span className="font-medium text-yellow-500">⭐</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Perfect Score</span>
                      <span className="font-medium text-yellow-500">⭐</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Leaderboard Card */}
              <Card className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                    <Trophy className="h-5 w-5" />
                    Leaderboard
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Your Rank</span>
                      <span className="font-medium text-amber-600 dark:text-amber-400">#15</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Top Score</span>
                      <span className="font-medium text-amber-600 dark:text-amber-400">95%</span>
                    </div>
                    <Button 
                      className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white"
                      onClick={() => navigate('/leaderboard')}
                    >
                      View Full Leaderboard
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Brain Games Section */}
            <div className="space-y-4 mb-12">
              <div className="flex items-center gap-2">
                <Brain className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Brain Games</h2>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                Challenge your mind with these engaging games
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Tic Tac Toe Card */}
                <Card className="hover:shadow-lg transition-shadow bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="bg-indigo-100 dark:bg-indigo-900/30 p-3 rounded-full">
                        <X className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400">Tic Tac Toe</h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        Classic strategy game to test your tactical skills
                      </p>
                      <Button 
                        onClick={() => navigate('/games/tic-tac-toe')}
                        className="w-full bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-600 hover:to-blue-600 text-white"
                      >
                        Play Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Reaction Test Card */}
                <Card className="hover:shadow-lg transition-shadow bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-full">
                        <Timer className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-purple-600 dark:text-purple-400">Reaction Test</h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        Test your reflexes and reaction time
                      </p>
                      <Button 
                        onClick={() => navigate('/games/reaction-test')}
                        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                      >
                        Play Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Sudoku Card */}
                <Card className="hover:shadow-lg transition-shadow bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20">
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="bg-amber-100 dark:bg-amber-900/30 p-3 rounded-full">
                        <Grid className="h-8 w-8 text-amber-600 dark:text-amber-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-amber-600 dark:text-amber-400">Sudoku</h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        Classic number puzzle to challenge your logic
                      </p>
                      <Button 
                        onClick={() => navigate('/games/sudoku')}
                        className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white"
                      >
                        Play Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Odd-one-Out Card */}
                <Card className="hover:shadow-lg transition-shadow bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20">
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="bg-amber-100 dark:bg-amber-900/30 p-3 rounded-full">
                        <Globe className="h-8 w-8 text-amber-600 dark:text-amber-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-amber-600 dark:text-amber-400">Odd-one-Out</h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        Test your geographical knowledge by finding the odd one out in each challenge
                      </p>
                      <Button 
                        onClick={() => window.location.href = 'https://geo-transform-tales.lovable.app/odd-one-out'}
                        className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white"
                      >
                        Start Challenge
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Subjects Section */}
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Subjects</h2>
                <p className="text-gray-600 dark:text-gray-300">
                  Choose a subject to start learning
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {subjects.map((subject) => (
                  <Card
                    key={subject.id}
                    className="hover:shadow-lg transition-shadow cursor-pointer bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900"
                    onClick={() => navigate(`/subject/${subject.id}`)}
                  >
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 text-2xl">
                        <span className="text-3xl">{subject.icon}</span>
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                          {subject.title}
                        </span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">{subject.description}</p>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {subject.chapters.length} chapters available
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Virtual World Section */}
            <div className="mt-12 mb-12">
              <div className="mb-6">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Enter into the Virtual World</h2>
                <p className="text-gray-600 dark:text-gray-300">
                  Scan the QR code to explore interactive 3D models
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
  <CardHeader>
    <CardTitle className="flex items-center gap-3 text-2xl">
      <span className="text-3xl">🧬</span>
      <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
        Human Body
      </span>
    </CardTitle>
  </CardHeader>
  <CardContent className="flex flex-col items-center gap-4">
    <a 
      href="https://sketchfab.com/3d-models/human-body-5707bbe0b1714f9a94097536eabaac73" 
      target="_blank" 
      rel="noopener noreferrer"
      className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-md transition-all"
    >
      View 3D Model
    </a>
    <p className="text-gray-600 dark:text-gray-300 text-center">
      Click to explore detailed 3D models of human anatomy
    </p>
  </CardContent>
</Card>
<Card className="hover:shadow-lg transition-shadow cursor-pointer bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
  <CardHeader>
    <CardTitle className="flex items-center gap-3 text-2xl">
      <span className="text-3xl">🌌</span>
      <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
        Solar System
      </span>
    </CardTitle>
  </CardHeader>
  <CardContent className="flex flex-col items-center gap-4">
    <a 
      href="https://sketchfab.com/3d-models/solarsystem-412c4d4cde094abaaa9745b55445f3d2" 
      target="_blank" 
      rel="noopener noreferrer"
      className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-md transition-all"
    >
      View 3D Model
    </a>
    <p className="text-gray-600 dark:text-gray-300 text-center">
      Click to explore interactive 3D models of our solar system
    </p>
  </CardContent>
</Card>
              </div>
            </div>
            <div className="mt-12 mb-12">
  <div className="mb-6">
    <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">References</h2>
    <p className="text-gray-600 dark:text-gray-300">
      Access additional learning materials and resources
    </p>
  </div>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <Card className="hover:shadow-lg transition-shadow bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
      <CardContent className="p-6">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-full">
            <Folder className="h-8 w-8 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-xl font-semibold text-green-600 dark:text-green-400">Study Materials</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Access our collection of reference materials, study guides, and additional resources
          </p>
          <Button 
            onClick={() => window.open('https://drive.google.com/drive/folders/147nSSbp0bqg0fD5Q-vGl7mJirXxwQIIi?usp=sharing', '_blank')}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
          >
            Open Resources
          </Button>
        </div>
      </CardContent>
    </Card>
  </div>
</div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center space-y-6 py-12">
            <h2 className="text-2xl font-semibold text-center bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Start Your Learning Journey Today
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-center max-w-md">
              Sign in to access all features, track your progress, and compete with others
            </p>
            <div className="flex gap-4">
              <Button 
                onClick={() => navigate('/login')}
                className="bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-600 hover:to-blue-600 text-white"
              >
                Sign In
              </Button>
              <Button 
                variant="outline" 
                onClick={() => navigate('/register')}
                className="border-indigo-500 text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20"
              >
                Create Account
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;