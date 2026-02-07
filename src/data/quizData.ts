export type QuestionType = 'multiple-choice' | 'true-false';

export interface Question {
  id: string;
  subject: string;
  type: QuestionType;
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  image?: string;
  level: number;
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export const subjects: Subject[] = [
  {
    id: 'mathematics',
    name: 'Mathematics',
    icon: '📐',
    color: 'bg-blue-500',
    description: 'Master algebra, calculus, and geometry',
  },
  {
    id: 'physics',
    name: 'Physics',
    icon: '⚛️',
    color: 'bg-purple-500',
    description: 'Understand mechanics, electricity, and modern physics',
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    icon: '🧪',
    color: 'bg-green-500',
    description: 'Learn organic, inorganic, and physical chemistry',
  },
  {
    id: 'biology',
    name: 'Biology',
    icon: '🧬',
    color: 'bg-red-500',
    description: 'Explore cells, genetics, and human physiology',
  },
  {
    id: 'neet',
    name: 'NEET',
    icon: '🏥',
    color: 'bg-emerald-600',
    description: 'Prepare for medical entrance with specialized questions',
  },
];

export const questions: Question[] = [
  {
    id: 'math-1',
    subject: 'mathematics',
    type: 'multiple-choice',
    difficulty: 'medium',
    question: 'If f(x) = 2x² + 3x - 5, what is f(3)?',
    options: ['16', '22', '20', '10'],
    correctAnswer: '22',
    explanation: 'f(3) = 2(3)² + 3(3) - 5 = 2(9) + 9 - 5 = 18 + 9 - 5 = 22',
    level: 1
  },
  {
    id: 'math-2',
    subject: 'mathematics',
    type: 'multiple-choice',
    difficulty: 'medium',
    question: 'Solve for x: 2x - 5 = 11',
    options: ['x = 3', 'x = 8', 'x = 6', 'x = 7'],
    correctAnswer: 'x = 8',
    explanation: '2x - 5 = 11\n2x = 16\nx = 8',
    level: 1
  },
  {
    id: 'math-3',
    subject: 'mathematics',
    type: 'true-false',
    difficulty: 'easy',
    question: 'The square root of 16 is 4.',
    options: ['True', 'False'],
    correctAnswer: 'True',
    explanation: '√16 = 4 because 4² = 16',
    level: 1
  },
  {
    id: 'physics-1',
    subject: 'physics',
    type: 'multiple-choice',
    difficulty: 'hard',
    question: 'What is the SI unit of force?',
    options: ['Watt', 'Joule', 'Newton', 'Pascal'],
    correctAnswer: 'Newton',
    explanation: 'The SI unit of force is the Newton (N). It is defined as the force needed to accelerate a mass of one kilogram at a rate of one meter per second squared.',
    image: '/images/physics/force-unit.png',
    level: 1
  },
  {
    id: 'physics-2',
    subject: 'physics',
    type: 'multiple-choice',
    difficulty: 'medium',
    question: 'Which of the following is a vector quantity?',
    options: ['Mass', 'Temperature', 'Energy', 'Displacement'],
    correctAnswer: 'Displacement',
    explanation: 'Displacement is a vector quantity because it has both magnitude and direction. Mass, temperature, and energy are scalar quantities.',
    image: '/images/physics/vector-quantity.png',
    level: 1
  },
  {
    id: 'physics-3',
    subject: 'physics',
    type: 'multiple-choice',
    difficulty: 'medium',
    question: 'What is the formula for calculating velocity?',
    options: ['v = d/t', 'v = t/d', 'v = d × t', 'v = d²/t'],
    correctAnswer: 'v = d/t',
    explanation: 'Velocity is calculated by dividing the distance traveled by the time taken (v = d/t).',
    image: '/images/physics/velocity-formula.png',
    level: 2
  },
  {
    id: 'physics-4',
    subject: 'physics',
    type: 'multiple-choice',
    difficulty: 'hard',
    question: 'What is the law of conservation of energy?',
    options: [
      'Energy can be created and destroyed',
      'Energy can only be created',
      'Energy can only be destroyed',
      'Energy cannot be created or destroyed, only transformed'
    ],
    correctAnswer: 'Energy cannot be created or destroyed, only transformed',
    explanation: 'The law of conservation of energy states that energy cannot be created or destroyed, it can only be transformed from one form to another.',
    image: '/images/physics/energy-conservation.png',
    level: 3
  },
  {
    id: 'chemistry-1',
    subject: 'chemistry',
    type: 'multiple-choice',
    difficulty: 'medium',
    question: 'What is the chemical formula for water?',
    options: ['H2O', 'CO2', 'NaCl', 'CH4'],
    correctAnswer: 'H2O',
    explanation: 'Water is composed of two hydrogen atoms and one oxygen atom, resulting in the chemical formula H2O.',
    level: 1
  },
  {
    id: 'chemistry-2',
    subject: 'chemistry',
    type: 'true-false',
    difficulty: 'easy',
    question: 'Acids turn blue litmus paper red.',
    options: ['True', 'False'],
    correctAnswer: 'True',
    explanation: 'Acids turn blue litmus paper red, while bases turn red litmus paper blue.',
    level: 1
  },
  {
    id: 'biology-1',
    subject: 'biology',
    type: 'multiple-choice',
    difficulty: 'hard',
    question: 'Which organelle is responsible for protein synthesis in a cell?',
    options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi apparatus'],
    correctAnswer: 'Ribosome',
    explanation: 'Ribosomes are the cellular organelles responsible for protein synthesis. They read the messenger RNA (mRNA) and translate it into a polypeptide chain.',
    level: 1
  },
  {
    id: 'biology-2',
    subject: 'biology',
    type: 'multiple-choice',
    difficulty: 'medium',
    question: 'What is the process by which plants make their food?',
    options: ['Respiration', 'Photosynthesis', 'Transpiration', 'Fermentation'],
    correctAnswer: 'Photosynthesis',
    explanation: 'Photosynthesis is the process by which green plants and some other organisms use sunlight to synthesize foods with carbon dioxide and water.',
    level: 1
  },
  {
    id: 'neet-1',
    subject: 'neet',
    type: 'multiple-choice',
    difficulty: 'medium',
    question: 'Which of the following is not a component of the human respiratory system?',
    options: ['Trachea', 'Bronchi', 'Alveoli', 'Nephron'],
    correctAnswer: 'Nephron',
    explanation: 'Nephron is the functional unit of the kidney, part of the excretory system, not the respiratory system. The respiratory system includes trachea, bronchi, and alveoli.',
    level: 1
  },
  {
    id: 'neet-2',
    subject: 'neet',
    type: 'multiple-choice',
    difficulty: 'hard',
    question: 'Which vitamin deficiency causes night blindness?',
    options: ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'],
    correctAnswer: 'Vitamin A',
    explanation: 'Vitamin A is essential for vision, particularly in dim light. Deficiency leads to night blindness (nyctalopia) as it affects the photoreceptors in the retina.',
    level: 1
  },
  {
    id: 'neet-3',
    subject: 'neet',
    type: 'multiple-choice',
    difficulty: 'medium',
    question: 'Which chamber of the heart has the thickest muscular wall?',
    options: ['Right atrium', 'Left atrium', 'Right ventricle', 'Left ventricle'],
    correctAnswer: 'Left ventricle',
    explanation: 'The left ventricle has the thickest wall because it needs to pump blood throughout the entire body against high pressure in the systemic circulation.',
    level: 1
  },
  {
    id: 'neet-4',
    subject: 'neet',
    type: 'true-false',
    difficulty: 'easy',
    question: 'The pancreas is both an endocrine and exocrine gland.',
    options: ['True', 'False'],
    correctAnswer: 'True',
    explanation: 'The pancreas is both endocrine (producing hormones like insulin and glucagon) and exocrine (producing digestive enzymes).',
    level: 1
  },
];

export const getQuestionsBySubject = (subject: string, userLevel: number = 1): Question[] => {
  return questions.filter(q => 
    q.subject === subject && 
    q.level <= userLevel
  );
};

export const getQuestionsByDifficulty = (difficulty: 'easy' | 'medium' | 'hard', userLevel: number = 1): Question[] => {
  return questions.filter(q => 
    q.difficulty === difficulty && 
    q.level <= userLevel
  );
};
