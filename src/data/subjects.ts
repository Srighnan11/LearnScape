export interface Chapter {
  id: string;
  title: string;
  content: string;
  diagrams: string[];
  quiz: {
    questions: {
      question: string;
      options: string[];
      correctAnswer: number;
      explanation: string;
    }[];
  };
  games?: {
    title: string;
    description: string;
    url: string;
    icon: string;
  }[];
}

export interface Subject {
  id: string;
  title: string;
  description: string;
  icon: string;
  chapters: Chapter[];
}

export const subjects: Subject[] = [
  {
    id: "physics",
    title: "Physics",
    description: "Explore the fundamental principles of physics",
    icon: "⚛️",
    chapters: [
      {
        id: "motion-and-force",
        title: "Motion and Force",
        content: "Learn about the principles of motion, force, and mechanics. Understand how objects move and interact with forces in the physical world.Learn about the principles of motion, force, and mechanics. Understand how objects move and interact with forces in the physical world.Learn about the principles of motion, force, and mechanics. Understand how objects move and interact with forces in the physical world.Learn about the principles of motion, force, and mechanics. Understand how objects move and interact with forces in the physical world.",
        diagrams: ["/diagrams/physics/force-diagram.png", "/diagrams/physics/motion-graph.png"],
        quiz: {
          questions: [
            {
              question: "What is the relationship between force, mass, and acceleration?",
              options: ["F = ma", "F = mv", "F = m/a", "F = m²a"],
              correctAnswer: 0,
              explanation: "Newton's second law states that force equals mass times acceleration (F = ma)."
            }
          ]
        },
        games: [
          {
            title: "Motion Maestro",
            description: "Explore the world of motion and mechanics in this interactive experience",
            url: "https://motion-maestro-motors.lovable.app/",
            icon: "🚗"
          }
        ]
      },
      {
        id: "fluid-dynamics",
        title: "Fluid Dynamics",
        content: "Study the behavior of fluids (liquids and gases) in motion. Learn about fluid flow, pressure, viscosity, and the principles that govern fluid behavior in various applications.Learn about the principles of motion, force, and mechanics. Understand how objects move and interact with forces in the physical world.Learn about the principles of motion, force, and mechanics. Understand how objects move and interact with forces in the physical world.Learn about the principles of motion, force, and mechanics. Understand how objects move and interact with forces in the physical world.",
        diagrams: ["/diagrams/physics/fluid-flow-diagram.png", "/diagrams/physics/pressure-diagram.png"],
        quiz: {
          questions: [
            {
              question: "What is Bernoulli's principle?",
              options: [
                "As fluid speed increases, pressure decreases",
                "As fluid speed increases, pressure increases",
                "Fluid pressure remains constant regardless of speed",
                "Fluid speed and pressure are unrelated"
              ],
              correctAnswer: 0,
              explanation: "Bernoulli's principle states that as the speed of a fluid increases, its pressure decreases."
            }
          ]
        },
        games: [
          {
            title: "River Runner",
            description: "Explore river systems and learn about water flow concepts",
            url: "https://river-runner-concepts-explored.lovable.app/",
            icon: "🌊"
          }
        ]
      },
      {
        id: "energy",
        title: "Energy and Work",
        content: "Energy is the capacity to do work, and work is done when a force causes displacement. There are various forms of energy including kinetic, potential, thermal, and electrical. The law of conservation of energy states that energy cannot be created or destroyed, only transformed from one form to another. Understanding energy transformations is crucial in fields ranging from mechanical engineering to environmental science.",
        diagrams: ["energy-diagram-1.png", "energy-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "What is the formula for kinetic energy?",
              options: ["KE = mv", "KE = 1/2 mv²", "KE = mgh", "KE = Fd"],
              correctAnswer: 1,
              explanation: "The formula for kinetic energy is KE = 1/2 mv², where m is mass and v is velocity."
            }
          ]
        },
        games: [
          {
            title: "Energy Quest",
            description: "Test your understanding of energy concepts in this interactive game",
            url: "https://energy-quest-game.lovable.app/",
            icon: "🔋"
          }
        ]
      },
      {
        id: "electricity",
        title: "Electricity and Magnetism",
        content: "Electricity and Magnetism are fundamental forces of nature that are closely related. Electricity involves the movement of electric charges, while magnetism deals with magnetic fields and their effects. Key concepts include electric fields, magnetic fields, electromagnetic induction, and circuits. These principles are essential for understanding modern technology, from power generation to electronic devices.",
        diagrams: ["electricity-diagram-1.png", "electricity-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "What is the unit of electric current?",
              options: ["Volt", "Ampere", "Ohm", "Watt"],
              correctAnswer: 1,
              explanation: "The unit of electric current is the Ampere (A), named after André-Marie Ampère."
            }
          ]
        },
        games: [
          {
            title: "Electric Circuit Adventure",
            description: "Build and test circuits in this interactive game",
            url: "https://electric-circuit-adventure.lovable.app/",
            icon: "🔌"
          }
        ]
      },
      {
        id: "waves-and-optics",
        title: "Waves and Optics",
        content: "Study the behavior of waves, light, and optical phenomena. Learn about reflection, refraction, and the nature of electromagnetic waves.Learn about the principles of motion, force, and mechanics. Understand how objects move and interact with forces in the physical world.Learn about the principles of motion, force, and mechanics. Understand how objects move and interact with forces in the physical world.Learn about the principles of motion, force, and mechanics. Understand how objects move and interact with forces in the physical world.",
        diagrams: ["/diagrams/physics/wave-diagram.png", "/diagrams/physics/optics-diagram.png"],
        quiz: {
          questions: [
            {
              question: "What is the speed of light in a vacuum?",
              options: ["3 x 10^8 m/s", "3 x 10^6 m/s", "3 x 10^10 m/s", "3 x 10^12 m/s"],
              correctAnswer: 0,
              explanation: "The speed of light in a vacuum is approximately 3 x 10^8 meters per second."
            }
          ]
        },
        games: [
          {
            title: "Optics and wave propagation",
            description: "Wave propagations through harmonics",
            url: "https://string-air-resonance-quest.lovable.app/",
            icon: "🌊"
          }
        ]
      },
      {
        id: "modern",
        title: "Modern Physics",
        content: "Modern Physics explores the revolutionary concepts that emerged in the 20th century, including quantum mechanics and relativity. Topics include atomic structure, nuclear physics, particle physics, and the theory of relativity. These concepts have transformed our understanding of the universe and led to technological advancements like nuclear power, lasers, and quantum computing.",
        diagrams: ["modern-diagram-1.png", "modern-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "Who proposed the theory of relativity?",
              options: ["Newton", "Einstein", "Maxwell", "Bohr"],
              correctAnswer: 1,
              explanation: "Albert Einstein proposed the theory of relativity, revolutionizing our understanding of space and time."
            }
          ]
        },
        games: [
          {
            title: "Quantum Leap",
            description: "Explore the world of quantum mechanics in this interactive game",
            url: "https://quantum-leap-game.lovable.app/",
            icon: "🌀"
          }
        ]
      }
    ]
  },
  {
    id: "chemistry",
    title: "Chemistry",
    icon: "🧪",
    description: "Discover the composition, properties, and reactions of matter",
    chapters: [
      {
        id: "atomic-structure",
        title: "Atomic Structure",
        content: "Atomic structure forms the foundation of chemistry, explaining how atoms are composed of protons, neutrons, and electrons. The arrangement of these subatomic particles determines an element\'s properties and behavior. Key concepts include atomic models, electron configuration, and quantum numbers. Understanding atomic structure is essential for explaining chemical bonding, reactions, and the periodic table. The discovery of atomic structure has revolutionized our understanding of matter and led to numerous technological advancements in fields ranging from medicine to materials science.",
        diagrams: ["/diagrams/chemistry/atom-diagram.png", "/diagrams/chemistry/periodic-table.png"],
        quiz: {
          questions: [
            {
              question: "What is the atomic number of an element?",
              options: ["Number of protons", "Number of neutrons", "Number of electrons", "Total number of particles"],
              correctAnswer: 0,
              explanation: "The atomic number represents the number of protons in an atom\'s nucleus."
            }
          ]
        },
        games: [
          {
            title: "Periodic Quest",
            description: "Test your knowledge of the periodic table in this exciting quiz challenge",
            url: "https://element-spot-challenge-quiz.lovable.app/",
            icon: "⚛️"
          }
        ]
      },
      {
        id: "chemical-reactions",
        title: "Chemical Reactions",
        content: "Chemical reactions are fundamental processes where substances transform into new products through the breaking and forming of chemical bonds. These reactions follow the law of conservation of mass, meaning the total mass of reactants equals the total mass of products. Key concepts include reaction types (synthesis, decomposition, single replacement, double replacement, and combustion), balancing equations, and energy changes. Understanding chemical reactions is crucial for applications ranging from industrial processes to biological systems. The study of reaction rates and mechanisms helps scientists develop new materials, medicines, and sustainable energy solutions.",
        diagrams: ["/diagrams/chemistry/reaction-diagram.png", "/diagrams/chemistry/energy-diagram.png"],
        quiz: {
          questions: [
            {
              question: "What type of reaction releases energy?",
              options: ["Exothermic", "Endothermic", "Isothermic", "Adiabatic"],
              correctAnswer: 0,
              explanation: "Exothermic reactions release energy to the surroundings."
            }
          ]
        },
        games: [
          {
            title: "Chemistry Lab",
            description: "Mix elements and discover new compounds in this interactive lab",
            url: "https://liquid-alchemy-lab-play.lovable.app/",
            icon: "🧪"
          }
        ]
      },
      {
        id: "bonding",
        title: "Chemical Bonding",
        content: "Chemical bonding explains how atoms combine to form molecules and compounds through various types of bonds. Ionic bonds form between metals and non-metals through electron transfer, while covalent bonds involve electron sharing between non-metals. Metallic bonds occur in pure metals through a sea of electrons. Understanding bonding helps explain properties like melting points, conductivity, and reactivity. This knowledge is crucial for designing new materials and understanding biological processes. The study of chemical bonding has led to innovations in materials science, nanotechnology, and drug development.",
        diagrams: ["bonding-diagram-1.png", "bonding-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "What type of bond forms between a metal and a non-metal?",
              options: ["Covalent", "Ionic", "Metallic", "Hydrogen"],
              correctAnswer: 1,
              explanation: "Ionic bonds typically form between metals and non-metals through electron transfer."
            }
          ]
        },
        games: [
          {
            title: "Molecular Mixer",
            description: "Mix and match atoms to form stable molecules in this interactive game",
            url: "https://molecular-mixer-game.lovable.app/",
            icon: "🧪"
          }
        ]
      },
      {
        id: "organic",
        title: "Organic Chemistry",
        content: "Organic Chemistry focuses on carbon-containing compounds and their reactions. Topics include hydrocarbons, functional groups, and reaction mechanisms. This field is crucial for understanding biological molecules, pharmaceuticals, and materials science. Key concepts include isomerism, stereochemistry, and synthesis.",
        diagrams: ["organic-diagram-1.png", "organic-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "What is the simplest hydrocarbon?",
              options: ["Ethane", "Methane", "Propane", "Butane"],
              correctAnswer: 1,
              explanation: "Methane (CH₄) is the simplest hydrocarbon, consisting of one carbon atom and four hydrogen atoms."
            }
          ]
        },
        games: [
          {
            title: "Organic Molecule Builder",
            description: "Build and name organic molecules in this interactive game",
            url: "https://organic-molecule-builder.lovable.app/",
            icon: "🌿"
          }
        ]
      },
      {
        id: "thermo",
        title: "Thermodynamics",
        content: "Chemical Thermodynamics studies energy changes in chemical processes. Topics include enthalpy, entropy, and Gibbs free energy. Understanding thermodynamics helps predict reaction feasibility and equilibrium positions. This knowledge is essential for designing chemical processes and understanding biological systems.",
        diagrams: ["thermo-diagram-1.png", "thermo-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "What is the unit of enthalpy?",
              options: ["Joule", "Kelvin", "Pascal", "Mole"],
              correctAnswer: 0,
              explanation: "Enthalpy is measured in Joules (J), representing the heat content of a system."
            }
          ]
        },
        games: [
          {
            title: "Thermo Dynamics",
            description: "Test your knowledge of thermodynamics in this interactive game",
            url: "https://thermo-dynamics-game.lovable.app/",
            icon: "🔥"
          }
        ]
      }
    ]
  },
  {
    id: "math",
    title: "Mathematics",
    description: "Master mathematical concepts and problem-solving techniques",
    icon: "📐",
    chapters: [
      {
        id: "algebra",
        title: "Algebra",
        content: "Learn about variables, equations, and mathematical relationships. Develop problem-solving skills through algebraic expressions.Learn about variables, equations, and mathematical relationships. Develop problem-solving skills through algebraic expressions.Learn about variables, equations, and mathematical relationships. Develop problem-solving skills through algebraic expressions.Learn about variables, equations, and mathematical relationships. Develop problem-solving skills through algebraic expressions.",
        diagrams: ["/diagrams/math/equation-diagram.png", "/diagrams/math/graph-diagram.png"],
        quiz: {
          questions: [
            {
              question: "What is the solution to 2x + 5 = 15?",
              options: ["x = 5", "x = 10", "x = 7.5", "x = 20"],
              correctAnswer: 0,
              explanation: "Subtract 5 from both sides: 2x = 10, then divide by 2: x = 5"
            }
          ]
        },
        games: [
          {
            title: "Math Maze",
            description: "Solve math puzzles and escape the maze in this challenging adventure",
            url: "https://math-maze-escape.lovable.app/",
            icon: "🔢"
          }
        ]
      },
      {
        id: "calculus",
        title: "Quadratic Equations",
        content: "Quadratic Equations is the mathematical study of continuous change. It has two major branches: differential calculus (concerning rates of change and slopes of curves) and integral calculus (concerning accumulation of quantities and areas under curves). These concepts are fundamental to understanding motion, growth, and many other natural phenomena. Calculus is widely used in physics, engineering, economics, and other fields.",
        diagrams: ["/diagrams/math/calculus-diagram-1.png", "/diagrams/math/calculus-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "What is the derivative of x²?",
              options: ["x", "2x", "x³/3", "2"],
              correctAnswer: 1,
              explanation: "The derivative of x² is 2x, using the power rule of differentiation."
            }
          ]
        },
        games: [
          {
            title: "Quadratic Quest",
            description: "Test your calculus knowledge in this interactive game",
            url: "https://equation-drift-racers.lovable.app/",
            icon: "🔢"
          }
        ]
      },
      {
        id: "geometry",
        title: "Geometric Principles",
        content: "Geometry is the branch of mathematics concerned with the properties and relationships of points, lines, surfaces, and solids. It includes the study of shapes, sizes, positions, and dimensions. Key concepts include angles, triangles, circles, and three-dimensional shapes. Geometry is essential in fields such as architecture, engineering, and computer graphics.",
        diagrams: ["geometry-diagram-1.png", "geometry-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "What is the sum of angles in a triangle?",
              options: ["90°", "180°", "270°", "360°"],
              correctAnswer: 1,
              explanation: "The sum of the interior angles of any triangle is always 180 degrees."
            }
          ]
        },
        games: [
          {
            title: "Shape Builder",
            description: "Build and name geometric shapes in this interactive game",
            url: "https://shape-builder-game.lovable.app/",
            icon: "📐"
          }
        ]
      },
      {
        id: "trigonometry",
        title: "Trigonometric Functions",
        content: "Trigonometry is the study of relationships between angles and sides of triangles. It involves trigonometric functions such as sine, cosine, and tangent, which relate angles to ratios of sides. These functions are fundamental in describing periodic phenomena, such as sound waves and circular motion. Trigonometry is essential in physics, engineering, and navigation.",
        diagrams: ["trigonometry-diagram-1.png", "trigonometry-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "What is sin²θ + cos²θ equal to?",
              options: ["0", "1", "2", "tanθ"],
              correctAnswer: 1,
              explanation: "This is the Pythagorean identity in trigonometry: sin²θ + cos²θ = 1"
            }
          ]
        },
        games: [
          {
            title: "Trigonometry Trivia",
            description: "Test your trigonometry knowledge in this interactive game",
            url: "https://trigonometry-trivia-game.lovable.app/",
            icon: "🔢"
          }
        ]
      },
      {
        id: "probability",
        title: "Probability and Statistics",
        content: "Probability is the branch of mathematics concerned with the analysis of random phenomena. It includes the study of events, outcomes, and the likelihood of different results. Statistics involves collecting, analyzing, interpreting, and presenting data. These concepts are crucial in fields such as finance, science, and social sciences for making informed decisions based on data.",
        diagrams: ["probability-diagram-1.png", "probability-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "What is the probability of getting heads when flipping a fair coin?",
              options: ["0.25", "0.5", "0.75", "1"],
              correctAnswer: 1,
              explanation: "A fair coin has two equally likely outcomes: heads or tails, so the probability is 0.5"
            }
          ]
        },
        games: [
          {
            title: "Statistics Adventure",
            description: "Solve statistical puzzles and uncover hidden patterns in this interactive game",
            url: "https://dice-of-destiny-paths.lovable.app/",
            icon: "📊"
          }
        ]
      }
    ]
  },
  {
    id: "mains",
    title: "JEE Mains",
    description: "Prepare for JEE Mains with comprehensive study material",
    icon: "🎯",
    chapters: [
      {
        id: "mechanics",
        title: "Engineering Mechanics",
        content: "Engineering Mechanics is the foundation of mechanical engineering, dealing with the behavior of physical bodies under the action of forces. It includes statics (study of bodies at rest) and dynamics (study of bodies in motion). Key concepts include equilibrium, moments, friction, and kinematics. This knowledge is essential for designing structures, machines, and mechanical systems.",
        diagrams: ["mechanics-diagram-1.png", "mechanics-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "What is the unit of moment of force?",
              options: ["Newton", "Joule", "Newton-meter", "Watt"],
              correctAnswer: 2,
              explanation: "Moment of force is measured in Newton-meter (N·m), representing torque."
            }
          ]
        },
        games: [
          {
            title: "Mechanics Mastery",
            description: "Test your knowledge of mechanical principles in this interactive game",
            url: "https://mechanics-mastery-game.lovable.app/",
            icon: "🚗"
          }
        ]
      },
      {
        id: "thermodynamics",
        title: "Thermodynamics",
        content: "Thermodynamics is the study of heat, work, and energy transfer. It includes the laws of thermodynamics, heat engines, and thermodynamic cycles. Key concepts include internal energy, enthalpy, entropy, and heat transfer. This knowledge is crucial for understanding power plants, refrigeration systems, and various industrial processes.",
        diagrams: ["thermodynamics-diagram-1.png", "thermodynamics-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "Which law of thermodynamics states that energy cannot be created or destroyed?",
              options: ["Zeroth Law", "First Law", "Second Law", "Third Law"],
              correctAnswer: 1,
              explanation: "The First Law of Thermodynamics is the law of conservation of energy."
            }
          ]
        },
        games: [
          {
            title: "Thermo Dynamics",
            description: "Test your thermodynamics knowledge in this interactive game",
            url: "https://thermo-dynamics-game.lovable.app/",
            icon: "🔥"
          }
        ]
      },
      {
        id: "electrical",
        title: "Electrical Circuits",
        content: "Electrical Circuits form the foundation of electrical engineering. Topics include Ohm's law, Kirchhoff's laws, circuit analysis, and network theorems. Understanding these concepts is essential for designing and analyzing electrical systems, from simple circuits to complex power networks.",
        diagrams: ["electrical-diagram-1.png", "electrical-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "What is the relationship between voltage, current, and resistance?",
              options: ["V = IR", "I = VR", "R = VI", "V = I/R"],
              correctAnswer: 0,
              explanation: "Ohm's Law states that voltage (V) equals current (I) times resistance (R)."
            }
          ]
        },
        games: [
          {
            title: "Circuit Builder",
            description: "Build and analyze electrical circuits in this interactive game",
            url: "https://circuit-builder-game.lovable.app/",
            icon: "🔌"
          }
        ]
      },
      {
        id: "materials",
        title: "Engineering Materials",
        content: "Engineering Materials covers the properties, behavior, and applications of different materials. Topics include mechanical properties, material testing, phase diagrams, and material selection. Understanding materials is crucial for designing components that meet specific performance requirements while considering factors like strength, durability, and cost.",
        diagrams: ["materials-diagram-1.png", "materials-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "Which material property describes resistance to permanent deformation?",
              options: ["Elasticity", "Plasticity", "Hardness", "Ductility"],
              correctAnswer: 2,
              explanation: "Hardness is the measure of a material's resistance to permanent deformation."
            }
          ]
        },
        games: [
          {
            title: "Material Mixer",
            description: "Mix and match materials to create strong and durable structures in this interactive game",
            url: "https://material-mixer-game.lovable.app/",
            icon: "📐"
          }
        ]
      },
      {
        id: "fluid",
        title: "Fluid Mechanics",
        content: "Fluid Mechanics deals with the behavior of fluids (liquids and gases) at rest and in motion. Topics include fluid properties, pressure, buoyancy, flow analysis, and Bernoulli's equation. This knowledge is essential for designing systems involving fluid flow, such as pipelines, pumps, and hydraulic systems.",
        diagrams: ["fluid-diagram-1.png", "fluid-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "What principle explains why airplanes can fly?",
              options: ["Pascal's Principle", "Archimedes' Principle", "Bernoulli's Principle", "Hooke's Law"],
              correctAnswer: 2,
              explanation: "Bernoulli's Principle explains how the pressure difference created by air moving over wings generates lift."
            }
          ]
        },
        games: [
          {
            title: "Fluid Flow Challenge",
            description: "Test your understanding of fluid mechanics in this interactive game",
            url: "https://fluid-flow-challenge-game.lovable.app/",
            icon: "🌊"
          }
        ]
      }
    ]
  },
  {
    id: "neet",
    title: "NEET",
    description: "Comprehensive preparation for NEET examination",
    icon: "🏥",
    chapters: [
      {
        id: "anatomy",
        title: "Human Anatomy",
        content: "Human Anatomy is the study of the structure of the human body. It includes the study of organs, tissues, and systems. Key topics include skeletal system, muscular system, nervous system, and circulatory system. Understanding anatomy is fundamental for medical professionals to diagnose and treat various conditions.",
        diagrams: ["anatomy-diagram-1.png", "anatomy-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "How many bones are in the adult human body?",
              options: ["206", "300", "150", "400"],
              correctAnswer: 0,
              explanation: "The adult human body has 206 bones, which form the skeletal system."
            }
          ]
        },
        games: [
          {
            title: "Anatomy Explorer",
            description: "Explore the human body in this interactive game",
            url: "https://anatomy-explorer-game.lovable.app/",
            icon: "🧬"
          }
        ]
      },
      {
        id: "physiology",
        title: "Human Physiology",
        content: "Human Physiology is the study of how the human body functions. It includes the study of various systems like respiratory, digestive, and nervous systems. Understanding physiology helps in comprehending how different organs work together to maintain homeostasis and respond to various stimuli.",
        diagrams: ["physiology-diagram-1.png", "physiology-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "Which organ produces insulin?",
              options: ["Liver", "Pancreas", "Kidney", "Stomach"],
              correctAnswer: 1,
              explanation: "The pancreas produces insulin, which regulates blood sugar levels."
            }
          ]
        },
        games: [
          {
            title: "Physiology Adventure",
            description: "Explore the human body in this interactive game",
            url: "https://physiology-adventure-game.lovable.app/",
            icon: "🧬"
          }
        ]
      },
      {
        id: "biochemistry",
        title: "Biochemistry",
        content: "Biochemistry is the study of chemical processes within living organisms. It includes the study of biomolecules, metabolism, and molecular biology. Understanding biochemistry is crucial for comprehending various biological processes and developing medical treatments.",
        diagrams: ["biochemistry-diagram-1.png", "biochemistry-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "What is the primary energy currency of cells?",
              options: ["Glucose", "ATP", "NADH", "FADH2"],
              correctAnswer: 1,
              explanation: "ATP (Adenosine Triphosphate) is the primary energy currency of cells."
            }
          ]
        },
        games: [
          {
            title: "Biochemistry Lab",
            description: "Perform experiments and learn about biochemical processes in this interactive game",
            url: "https://biochemistry-lab-game.lovable.app/",
            icon: "🧪"
          }
        ]
      },
      {
        id: "botany",
        title: "Plant Biology",
        content: "Plant Biology covers the study of plant structure, function, growth, and reproduction. Topics include plant anatomy, physiology, and ecology. Understanding plant biology is essential for fields like agriculture, horticulture, and environmental science.",
        diagrams: ["botany-diagram-1.png", "botany-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "What is the process by which plants make their food?",
              options: ["Respiration", "Photosynthesis", "Transpiration", "Germination"],
              correctAnswer: 1,
              explanation: "Photosynthesis is the process by which plants convert sunlight into chemical energy."
            }
          ]
        },
        games: [
          {
            title: "Plant Explorer",
            description: "Explore plant biology in this interactive game",
            url: "https://plant-explorer-game.lovable.app/",
            icon: "🌿"
          }
        ]
      },
      {
        id: "zoology",
        title: "Animal Biology",
        content: "Animal Biology covers the study of animal structure, function, behavior, and evolution. Topics include animal classification, physiology, and ecology. Understanding animal biology is crucial for fields like veterinary science, wildlife conservation, and biomedical research.",
        diagrams: ["zoology-diagram-1.png", "zoology-diagram-2.png"],
        quiz: {
          questions: [
            {
              question: "Which is the largest phylum in the animal kingdom?",
              options: ["Chordata", "Arthropoda", "Mollusca", "Annelida"],
              correctAnswer: 1,
              explanation: "Arthropoda is the largest phylum, including insects, spiders, and crustaceans."
            }
          ]
        },
        games: [
          {
            title: "Animal Kingdom Quest",
            description: "Test your knowledge of animal biology in this interactive game",
            url: "https://animal-kingdom-quest-game.lovable.app/",
            icon: "🐾"
          }
        ]
      }
    ]
  },
  {
    id: 'biology',
    title: 'Biology',
    icon: '🧬',
    description: 'Explore the fascinating world of living organisms and their interactions',
    chapters: [
      {
        id: 'heart',
        title: 'Heart',
        content: 'Study the structure and function of the heart. Learn about circulation, cardiac cycle, and cardiovascular health.Study the structure and function of the heart. Learn about circulation, cardiac cycle, and cardiovascular health.Study the structure and function of the heart. Learn about circulation, cardiac cycle, and cardiovascular health.Study the structure and function of the heart. Learn about circulation, cardiac cycle, and cardiovascular health.',
        diagrams: ['/diagrams/physics/heart-diagram.png', '/diagrams/physics/circulation-diagram.png'],
        quiz: {
          questions: [
            {
              question: 'What is the main function of the heart?',
              options: ['Pump blood', 'Produce hormones', 'Filter blood', 'Store blood'],
              correctAnswer: 0,
              explanation: 'The heart\'s primary function is to pump blood throughout the body.'
            }
          ]
        },
        games: [
          {
            title: 'Cardio Flow',
            description: 'Learn about cardiovascular systems and blood flow in this interactive experience',
            url: 'https://cardio-flow-explorer.lovable.app/',
            icon: '❤️'
          }
        ]
      },
      {
        id: 'foodchain',
        title: 'Food Chain',
        content: 'Food chains represent the relationships between organisms in an ecosystem, showing how energy flows from one organism to another. Starting with producers (plants) that capture energy from the sun through photosynthesis, the chain continues through primary consumers (herbivores), secondary consumers (carnivores), and sometimes tertiary consumers (top predators). Understanding food chains helps us comprehend ecosystem dynamics, energy transfer, and the delicate balance of nature. This knowledge is crucial for conservation efforts and maintaining biodiversity.',
        diagrams: ['/diagrams/biology/food-chain.png', '/diagrams/biology/ecosystem-pyramid.png'],
        quiz: {
          questions: [
            {
              question: 'What is the primary source of energy in most food chains?',
              options: ['Sun', 'Water', 'Soil', 'Air'],
              correctAnswer: 0,
              explanation: 'The Sun is the primary source of energy in most food chains, as plants convert solar energy into chemical energy through photosynthesis.'
            },
            {
              question: 'Which organisms are called producers in a food chain?',
              options: ['Herbivores', 'Plants', 'Carnivores', 'Decomposers'],
              correctAnswer: 1,
              explanation: 'Plants are called producers because they produce their own food through photosynthesis and form the base of most food chains.'
            }
          ]
        },
        games: [
          {
            title: 'Food Web Explorer',
            description: 'Build and explore food webs in different ecosystems',
            url: 'https://eco-web-builders-game.lovable.app/',
            icon: '🌿'
          }
        ]
      },
      {
        id: 'genetics',
        title: 'Genetics',
        content: `Genetics is the study of heredity and variation in living organisms. This chapter explores DNA structure, genes, chromosomes, and how traits are passed from parents to offspring. You'll learn about Mendelian inheritance, genetic disorders, and modern genetic technologies like CRISPR. The chapter also covers genetic engineering applications in medicine, agriculture, and biotechnology. Understanding genetics helps us comprehend how traits are inherited and how genetic variations contribute to evolution.`,
        diagrams: ['/diagrams/dna-structure.png', '/diagrams/punnett-square.png'],
        quiz: {
          questions: [
            {
              question: 'What is the basic unit of heredity?',
              options: ['Chromosome', 'Gene', 'DNA', 'Protein'],
              correctAnswer: 1,
              explanation: 'A gene is the basic physical and functional unit of heredity. Genes are made up of DNA and act as instructions to make molecules called proteins.'
            },
            {
              question: 'Which scientist is known as the "Father of Genetics"?',
              options: ['Charles Darwin', 'Gregor Mendel', 'James Watson', 'Rosalind Franklin'],
              correctAnswer: 1,
              explanation: 'Gregor Mendel is considered the father of genetics for his pioneering work on inheritance in pea plants, which established many of the rules of heredity.'
            }
          ]
        }
      },
      {
        id: 'human-anatomy',
        title: 'Human Anatomy',
        content: `Human anatomy is the study of the structure of the human body. This chapter covers the major organ systems including the skeletal, muscular, circulatory, respiratory, digestive, and nervous systems. You'll learn about the structure and function of each system, how they work together, and common health issues related to each system. The chapter includes detailed information about bones, muscles, organs, and their relationships within the body. Understanding human anatomy is essential for careers in medicine, physical therapy, and other health-related fields.`,
        diagrams: ['/diagrams/skeleton.png', '/diagrams/organ-systems.png'],
        quiz: {
          questions: [
            {
              question: 'Which organ system is responsible for pumping blood throughout the body?',
              options: ['Respiratory System', 'Circulatory System', 'Digestive System', 'Nervous System'],
              correctAnswer: 1,
              explanation: 'The circulatory system, consisting of the heart, blood vessels, and blood, is responsible for pumping and circulating blood throughout the body.'
            },
            {
              question: 'What is the largest organ in the human body?',
              options: ['Liver', 'Brain', 'Skin', 'Heart'],
              correctAnswer: 2,
              explanation: 'The skin is the largest organ in the human body, covering the entire body and serving as a protective barrier against the external environment.'
            }
          ]
        }
      },
      {
        id: 'ecology',
        title: 'Ecology',
        content: `Ecology is the study of how organisms interact with each other and their environment. This chapter explores ecosystems, food chains, energy flow, and the cycling of nutrients. You'll learn about different biomes, population dynamics, and the impact of human activities on the environment. The chapter covers important ecological concepts like biodiversity, conservation, and sustainable development. Understanding ecology helps us appreciate the complex relationships in nature and the importance of environmental protection.`,
        diagrams: ['/diagrams/food-web.png', '/diagrams/carbon-cycle.png'],
        quiz: {
          questions: [
            {
              question: 'What is the primary source of energy for most ecosystems?',
              options: ['Geothermal Energy', 'Wind Energy', 'Solar Energy', 'Chemical Energy'],
              correctAnswer: 2,
              explanation: 'Solar energy is the primary source of energy for most ecosystems, as it is captured by plants through photosynthesis and then transferred through the food chain.'
            },
            {
              question: 'Which of the following is a primary consumer in a food chain?',
              options: ['Lion', 'Grass', 'Rabbit', 'Fungus'],
              correctAnswer: 2,
              explanation: 'A primary consumer is an organism that feeds on plants. In this case, the rabbit is a primary consumer as it eats grass (producer).'
            }
          ]
        }
      },
      {
        id: 'evolution',
        title: 'Evolution',
        content: 'Evolution is the process by which different kinds of living organisms are thought to have developed and diversified from earlier forms. This chapter covers Darwin\'s theory of natural selection, evidence for evolution, and the mechanisms of evolutionary change. You\'ll learn about speciation, adaptation, and the role of genetic variation in evolution. The chapter also explores human evolution and the impact of evolution on modern medicine and agriculture. Understanding evolution helps us comprehend the diversity of life on Earth and our place in the natural world.',
        diagrams: ['/diagrams/biology/evolution-tree.png', '/diagrams/biology/natural-selection.png'],
        quiz: {
          questions: [
            {
              question: 'Who proposed the theory of evolution by natural selection?',
              options: ['Gregor Mendel', 'Charles Darwin', 'Alfred Russel Wallace', 'Jean-Baptiste Lamarck'],
              correctAnswer: 1,
              explanation: 'Charles Darwin proposed the theory of evolution by natural selection in his book "On the Origin of Species" published in 1859.'
            },
            {
              question: 'What is the primary mechanism of evolution?',
              options: ['Natural Selection', 'Genetic Drift', 'Mutation', 'Gene Flow'],
              correctAnswer: 0,
              explanation: 'Natural selection is the primary mechanism of evolution, where organisms with traits that better enable them to adapt to their environment will survive and reproduce more successfully.'
            }
          ]
        }
      }
    ]
  }
];
