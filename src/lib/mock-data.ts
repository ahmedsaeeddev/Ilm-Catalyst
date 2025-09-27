import type { QuizQuestion, CurriculumData } from './types';

export const topics = [
  'Circulatory System',
  'Ecosystems',
  'Physics and Gravity',
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What is the main function of the heart in the human body?',
    options: ['To pump blood', 'To digest food', 'To help us breathe', 'To filter waste'],
    correctAnswer: 'To pump blood',
    concept: 'Circulatory System',
  },
  {
    id: 'q2',
    question: 'Which of these is a primary producer in a food chain?',
    options: ['Lion', 'Grass', 'Human', 'Mushroom'],
    correctAnswer: 'Grass',
    concept: 'Ecosystems',
  },
  {
    id: 'q3',
    question: 'What force keeps planets in orbit around the sun?',
    options: ['Magnetism', 'Friction', 'Gravity', 'Tension'],
    correctAnswer: 'Gravity',
    concept: 'Physics and Gravity',
  },
];

export const curriculumData: CurriculumData = {
  'punjab': {
    'circulatory-system': 'The circulatory system, also known as the cardiovascular system, is a vital organ system that delivers essential substances like oxygen and nutrients to all cells in the body. It is composed of the heart, blood vessels, and blood. The heart acts as a muscular pump that propels blood throughout the body.',
    'ecosystems': 'An ecosystem consists of all the organisms and the physical environment with which they interact. These biotic and abiotic components are linked together through nutrient cycles and energy flows. Energy enters the system through photosynthesis and is incorporated into plant tissue. By feeding on plants and on one another, animals play an important role in the movement of matter and energy through the system.',
  },
  'sindh': {
    'circulatory-system': 'In humans, the circulatory system is responsible for transporting materials. It consists of the heart, which is a four-chambered pump, and a network of tubes called blood vessels. These vessels include arteries, veins, and capillaries, which carry blood to and from all parts of the body.',
    'gravity': 'Gravity is the universal force of attraction acting between all matter. It is by far the weakest known force in nature and thus plays no role in determining the internal properties of everyday matter. On the other hand, through its long reach and universal action, it controls the trajectories of bodies in the solar system and elsewhere in the universe and the structures and evolution of stars, galaxies, and the whole cosmos.',
  },
  'national': {
    'circulatory-system': 'The human circulatory system functions to transport blood and oxygen from the lungs to the various tissues of the body. The heart is the key organ in the circulatory system. As a hollow, muscular pump, its main function is to propel blood throughout the body.',
    'ecosystems': 'An ecosystem includes all of the living things (plants, animals, and organisms) in a given area, interacting with each other, and also with their non-living environments (weather, earth, sun, soil, climate, atmosphere).',
  }
};