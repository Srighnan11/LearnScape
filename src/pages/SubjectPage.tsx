import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { subjects } from '../data/subjects';

const SubjectPage: React.FC = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const navigate = useNavigate();
  
  const subject = subjects.find(s => s.id === subjectId);
  
  if (!subject) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Subject not found</h1>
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
          onClick={() => navigate('/')}
          className="mb-6"
        >
          ← Back to Home
        </Button>

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{subject.icon} {subject.title}</h1>
          <p className="text-xl text-muted-foreground">{subject.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subject.chapters.map((chapter) => (
            <Card key={chapter.id} className="hover:shadow-lg transition-shadow bg-card">
              <CardHeader>
                <CardTitle className="text-xl">{chapter.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{chapter.content}</p>
                <div className="flex justify-between items-center">
                  <Button
                    variant="outline"
                    onClick={() => navigate(`/subject/${subjectId}/chapter/${chapter.id}`)}
                  >
                    Learn More
                  </Button>
                  <Button
                    onClick={() => navigate(`/subject/${subjectId}/chapter/${chapter.id}/quiz`)}
                  >
                    Take Quiz
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubjectPage; 