
import React, { useEffect, useState } from 'react';
import { CheckCircle, XCircle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

type FeedbackType = 'correct' | 'incorrect' | 'info';

interface FeedbackMessageProps {
  type: FeedbackType;
  message: string;
  visible: boolean;
  onClose?: () => void;
  autoHideDuration?: number;
}

const FeedbackMessage: React.FC<FeedbackMessageProps> = ({
  type,
  message,
  visible,
  onClose,
  autoHideDuration = 3000,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(visible);
    
    if (visible && autoHideDuration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        if (onClose) onClose();
      }, autoHideDuration);
      
      return () => clearTimeout(timer);
    }
  }, [visible, autoHideDuration, onClose]);

  if (!isVisible) return null;

  const getIcon = () => {
    switch (type) {
      case 'correct':
        return <CheckCircle size={20} className="text-quiz-correct" />;
      case 'incorrect':
        return <XCircle size={20} className="text-quiz-incorrect" />;
      case 'info':
        return <Info size={20} className="text-quiz-neutral" />;
    }
  };

  const getStyles = () => {
    switch (type) {
      case 'correct':
        return 'bg-quiz-correct/10 border-quiz-correct/20 text-quiz-correct';
      case 'incorrect':
        return 'bg-quiz-incorrect/10 border-quiz-incorrect/20 text-quiz-incorrect';
      case 'info':
        return 'bg-quiz-neutral/10 border-quiz-neutral/20 text-quiz-neutral';
    }
  };

  return (
    <div 
      className={cn(
        'animate-bounce-in fixed bottom-4 left-1/2 transform -translate-x-1/2 max-w-md w-full md:w-auto px-4 py-3 rounded-lg shadow-lg border',
        getStyles()
      )}
    >
      <div className="flex items-start">
        <div className="flex-shrink-0">
          {getIcon()}
        </div>
        <div className="ml-3">
          <p className="text-sm font-medium">{message}</p>
        </div>
      </div>
    </div>
  );
};

export default FeedbackMessage;
