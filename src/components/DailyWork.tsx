import * as React from 'react';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Check, Clock, Target, Trophy, Calendar } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface DailyTask {
  id: string;
  title: string;
  description: string;
  type: 'quiz' | 'revision' | 'practice';
  subject: string;
  completed: boolean;
  dueDate: Date;
}

const DailyWork: React.FC = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<DailyTask[]>([
    {
      id: '1',
      title: 'Physics Quiz',
      description: 'Complete the Newton\'s Laws quiz',
      type: 'quiz',
      subject: 'Physics',
      completed: false,
      dueDate: new Date(),
    },
    {
      id: '2',
      title: 'Chemistry Revision',
      description: 'Review periodic table and atomic structure',
      type: 'revision',
      subject: 'Chemistry',
      completed: false,
      dueDate: new Date(),
    },
    {
      id: '3',
      title: 'Math Practice',
      description: 'Solve 10 calculus problems',
      type: 'practice',
      subject: 'Mathematics',
      completed: false,
      dueDate: new Date(),
    },
  ]);

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const completedTasks = tasks.filter(task => task.completed).length;
    const totalTasks = tasks.length;
    setProgress((completedTasks / totalTasks) * 100);
  }, [tasks]);

  const handleTaskComplete = (taskId: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const getTaskIcon = (type: DailyTask['type']) => {
    switch (type) {
      case 'quiz':
        return <Target className="h-5 w-5" />;
      case 'revision':
        return <Clock className="h-5 w-5" />;
      case 'practice':
        return <Trophy className="h-5 w-5" />;
      default:
        return <Calendar className="h-5 w-5" />;
    }
  };

  const getTaskColor = (type: DailyTask['type']) => {
    switch (type) {
      case 'quiz':
        return 'bg-blue-500';
      case 'revision':
        return 'bg-green-500';
      case 'practice':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-quiz-primary" />
            Daily Work
          </CardTitle>
          <Badge variant="outline" className="text-sm">
            {tasks.filter(t => t.completed).length}/{tasks.length} Completed
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Daily Progress</span>
              <span className="font-medium">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <div className="space-y-4">
            {tasks.map(task => (
              <div
                key={task.id}
                className={`p-4 rounded-lg border ${
                  task.completed ? 'bg-muted' : 'bg-white'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-full ${getTaskColor(task.type)} text-white`}>
                      {getTaskIcon(task.type)}
                    </div>
                    <div>
                      <h3 className="font-medium">{task.title}</h3>
                      <p className="text-sm text-muted-foreground">{task.description}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="secondary" className="text-xs">
                          {task.subject}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {task.type}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant={task.completed ? "outline" : "default"}
                    size="sm"
                    onClick={() => handleTaskComplete(task.id)}
                    className="ml-4"
                  >
                    {task.completed ? (
                      <>
                        <Check className="h-4 w-4 mr-2" />
                        Completed
                      </>
                    ) : (
                      'Mark Complete'
                    )}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DailyWork; 