import React, { useEffect, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';

interface PhysicsAnimationProps {
  questionId: string;
  isVisible: boolean;
}

const PhysicsAnimation: React.FC<PhysicsAnimationProps> = ({ questionId, isVisible }) => {
  const controls = useAnimation();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isVisible) {
      controls.start('animate');
    } else {
      controls.start('initial');
    }
  }, [isVisible, controls]);

  const renderAnimation = () => {
    switch (questionId) {
      case 'physics-1': // Force unit (Newton) animation
        return (
          <div className="relative h-40 w-full bg-muted rounded-lg overflow-hidden">
            {/* Mass block */}
            <motion.div
              className="absolute bottom-0 left-1/2 w-16 h-16 bg-quiz-primary rounded-lg"
              initial={{ y: 0 }}
              animate={{ y: [0, -100, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            {/* Force arrow */}
            <motion.div
              className="absolute bottom-16 left-1/2 w-2 h-20 bg-quiz-secondary"
              initial={{ scaleY: 1 }}
              animate={{ scaleY: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            {/* Force label */}
            <motion.div
              className="absolute bottom-36 left-1/2 -translate-x-1/2 text-sm font-medium text-quiz-secondary"
              initial={{ opacity: 0.5 }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              1 N
            </motion.div>
          </div>
        );

      case 'physics-2': // Vector quantity animation
        return (
          <div className="relative h-40 w-full bg-muted rounded-lg overflow-hidden">
            {/* Vector arrow */}
            <motion.div
              className="absolute top-1/2 left-1/2 w-24 h-2 bg-quiz-primary"
              initial={{ rotate: 0 }}
              animate={{ rotate: [0, 45, 90, 45, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            {/* Vector head */}
            <motion.div
              className="absolute top-1/2 left-1/2 w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-quiz-primary border-b-8 border-b-transparent"
              initial={{ rotate: 0 }}
              animate={{ rotate: [0, 45, 90, 45, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            {/* Magnitude label */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-sm font-medium text-quiz-primary"
              initial={{ opacity: 0.5 }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              |v|
            </motion.div>
          </div>
        );

      case 'physics-3': // Velocity formula animation
        return (
          <div className="relative h-40 w-full bg-muted rounded-lg overflow-hidden">
            {/* Distance line */}
            <div className="absolute bottom-8 left-0 w-full h-1 bg-quiz-secondary/30" />
            {/* Moving object */}
            <motion.div
              className="absolute bottom-8 left-0 w-8 h-8 bg-quiz-primary rounded-full"
              initial={{ x: 0 }}
              animate={{ x: [0, 300, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            {/* Time markers */}
            <motion.div
              className="absolute bottom-8 left-0 w-2 h-4 bg-quiz-secondary"
              initial={{ x: 0 }}
              animate={{ x: [0, 300, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            {/* Formula display */}
            <motion.div
              className="absolute top-4 left-1/2 -translate-x-1/2 text-sm font-medium text-quiz-primary"
              initial={{ opacity: 0.5 }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              v = d/t
            </motion.div>
          </div>
        );

      case 'physics-4': // Energy conservation animation
        return (
          <div className="relative h-40 w-full bg-muted rounded-lg overflow-hidden">
            {/* Pendulum */}
            <motion.div
              className="absolute top-0 left-1/2 w-1 h-32 bg-quiz-secondary"
              initial={{ rotate: -30 }}
              animate={{ rotate: [-30, 30, -30] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            {/* Pendulum bob */}
            <motion.div
              className="absolute top-32 left-1/2 w-12 h-12 bg-quiz-primary rounded-full"
              initial={{ x: -30 }}
              animate={{ x: [30, -30, 30] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            {/* Energy transformation text */}
            <motion.div
              className="absolute top-4 left-1/2 -translate-x-1/2 text-sm font-medium text-quiz-primary"
              initial={{ opacity: 0.5 }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              PE → KE → PE
            </motion.div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 20 }}
      animate={controls}
      variants={{
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 }
      }}
      transition={{ duration: 0.5 }}
      className="w-full mb-6"
    >
      {renderAnimation()}
    </motion.div>
  );
};

export default PhysicsAnimation; 