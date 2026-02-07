import * as React from 'react';
import { subjects, Subject } from '../data/quizData';
import { cn } from '../lib/utils';

interface SubjectSelectionProps {
  onSelectSubject: (subject: Subject) => void;
  selectedSubject: Subject | null;
}

const SubjectSelection: React.FC<SubjectSelectionProps> = ({ 
  onSelectSubject,
  selectedSubject
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
      {subjects.map((subject) => (
        <div
          key={subject.id}
          className={cn(
            'subject-card animate-slide-in', 
            subject.color,
            selectedSubject?.id === subject.id ? 'ring-2 ring-white ring-offset-2' : ''
          )}
          style={{ animationDelay: `${subjects.indexOf(subject) * 100}ms` }}
          onClick={() => onSelectSubject(subject)}
        >
          <div className="text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl">{subject.icon}</span>
              <span className="text-xs font-semibold uppercase bg-white/20 px-2 py-1 rounded-full">
                MAINS
              </span>
            </div>
            <h3 className="text-lg font-bold mb-1">{subject.name}</h3>
            <p className="text-sm opacity-90">{subject.description}</p>
            
            <div className="mt-4 flex justify-between items-center">
              <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded-full">
                {Math.floor(Math.random() * 20) + 5} quizzes
              </span>
              <svg 
                className="w-6 h-6" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M9 5l7 7-7 7" 
                />
              </svg>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SubjectSelection;
