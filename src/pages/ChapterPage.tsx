import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { subjects } from '../data/subjects';

const ChapterPage: React.FC = () => {
  const { subjectId, chapterId } = useParams<{ subjectId: string; chapterId: string }>();
  const navigate = useNavigate();
  
  const subject = subjects.find(s => s.id === subjectId);
  const chapter = subject?.chapters.find(c => c.id === chapterId);
  
  if (!subject || !chapter) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Chapter not found</h1>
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

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-8">
        <Button
          variant="outline"
          onClick={() => navigate(`/subject/${subjectId}`)}
          className="mb-6"
        >
          ← Back to {subject.title}
        </Button>

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{chapter.title}</h1>
        </div>

        <Card className="mb-8 bg-card">
          <CardContent className="pt-6">
            <div className="prose max-w-none">
              <p className="text-lg mb-6">{chapter.content}</p>
              
              {chapter.diagrams.map((diagram, index) => (
                <div key={index} className="mb-6 flex justify-center">
                  <img
                    src={diagram}
                    alt={`Diagram ${index + 1}`}
                    className="w-64 h-auto rounded-lg shadow-md hover:shadow-lg transition-shadow"
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Games Section */}
        {chapter.games && chapter.games.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Interactive Games</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {chapter.games.map((game, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="text-4xl">{game.icon}</div>
                      <h3 className="text-xl font-semibold">{game.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        {game.description}
                      </p>
                      <Button 
                        onClick={() => window.location.href = game.url}
                        className="w-full"
                      >
                        Start Game
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-between items-center">
          <Button
            variant="outline"
            onClick={() => navigate(`/subject/${subjectId}`)}
          >
            Back to Chapters
          </Button>
          <Button
            onClick={() => navigate(`/subject/${subjectId}/chapter/${chapterId}/quiz`)}
          >
            Take Quiz
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChapterPage; 