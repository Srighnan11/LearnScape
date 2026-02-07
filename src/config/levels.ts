export interface LevelConfig {
  level: number;
  name: string;
  requiredXP: number;
  description: string;
  features: string[];
  quizDifficulty: 'easy' | 'medium' | 'hard';
  gameComplexity: 'basic' | 'intermediate' | 'advanced';
  rewards: {
    xp: number;
    badges?: string[];
  };
}

export const LEVELS: LevelConfig[] = [
  {
    level: 1,
    name: "Novice Explorer",
    requiredXP: 0,
    description: "Begin your learning journey",
    features: [
      "Basic physics quizzes",
      "Simple memory games",
      "Basic reaction tests"
    ],
    quizDifficulty: 'easy',
    gameComplexity: 'basic',
    rewards: {
      xp: 100,
      badges: ["First Steps"]
    }
  },
  {
    level: 2,
    name: "Knowledge Seeker",
    requiredXP: 500,
    description: "Expand your understanding",
    features: [
      "Medium difficulty physics",
      "Basic chemistry quizzes",
      "Enhanced memory games"
    ],
    quizDifficulty: 'easy',
    gameComplexity: 'basic',
    rewards: {
      xp: 200,
      badges: ["Quick Learner"]
    }
  },
  {
    level: 3,
    name: "Science Apprentice",
    requiredXP: 1500,
    description: "Dive deeper into science",
    features: [
      "Advanced physics concepts",
      "Medium chemistry quizzes",
      "Complex memory challenges"
    ],
    quizDifficulty: 'medium',
    gameComplexity: 'intermediate',
    rewards: {
      xp: 300,
      badges: ["Science Explorer"]
    }
  },
  {
    level: 4,
    name: "Master Scholar",
    requiredXP: 3000,
    description: "Challenge yourself with advanced topics",
    features: [
      "Expert physics problems",
      "Advanced chemistry",
      "Strategic thinking games"
    ],
    quizDifficulty: 'hard',
    gameComplexity: 'advanced',
    rewards: {
      xp: 400,
      badges: ["Master Mind"]
    }
  },
  {
    level: 5,
    name: "Grand Master",
    requiredXP: 5000,
    description: "Achieve excellence in all subjects",
    features: [
      "Expert-level quizzes",
      "Complex problem-solving games",
      "Advanced reaction challenges"
    ],
    quizDifficulty: 'hard',
    gameComplexity: 'advanced',
    rewards: {
      xp: 500,
      badges: ["Grand Master"]
    }
  }
];

export const getLevelByXP = (xp: number): LevelConfig => {
  return LEVELS.reduce((prev, curr) => {
    return xp >= curr.requiredXP ? curr : prev;
  });
};

export const getNextLevel = (currentLevel: number): LevelConfig | null => {
  return LEVELS.find(level => level.level === currentLevel + 1) || null;
};

export const calculateProgress = (currentXP: number, nextLevelXP: number): number => {
  return Math.min((currentXP / nextLevelXP) * 100, 100);
}; 