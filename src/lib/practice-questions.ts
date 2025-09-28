
import type { QuizQuestion } from './types';

export const practiceQuestions: QuizQuestion[] = [
  // Science
  {
    id: 'sci_q1',
    question: 'What is the chemical symbol for water?',
    options: ['O2', 'H2O', 'CO2', 'NaCl'],
    correctAnswer: 'H2O',
    concept: 'Chemistry',
  },
  {
    id: 'sci_q2',
    question: 'Which planet is known as the Red Planet?',
    options: ['Earth', 'Mars', 'Jupiter', 'Saturn'],
    correctAnswer: 'Mars',
    concept: 'Astronomy',
  },
  {
    id: 'sci_q3',
    question: 'What is the powerhouse of the cell?',
    options: ['Nucleus', 'Ribosome', 'Mitochondrion', 'Chloroplast'],
    correctAnswer: 'Mitochondrion',
    concept: 'Biology',
  },
  {
    id: 'sci_q4',
    question: "What is the force that opposes motion between two surfaces in contact?",
    options: ['Gravity', 'Friction', 'Magnetism', 'Inertia'],
    correctAnswer: 'Friction',
    concept: 'Physics',
  },
  {
    id: 'sci_q5',
    question: "What process do plants use to convert sunlight into food?",
    options: ['Respiration', 'Transpiration', 'Photosynthesis', 'Germination'],
    correctAnswer: 'Photosynthesis',
    concept: 'Biology',
  },

  // Mathematics
  {
    id: 'math_q1',
    question: 'What is the value of Pi (π) to two decimal places?',
    options: ['3.14', '3.15', '3.16', '3.13'],
    correctAnswer: '3.14',
    concept: 'Geometry',
  },
  {
    id: 'math_q2',
    question: 'What is 7 multiplied by 8?',
    options: ['54', '56', '58', '64'],
    correctAnswer: '56',
    concept: 'Arithmetic',
  },
  {
    id: 'math_q3',
    question: 'A triangle with all three sides of equal length is called?',
    options: ['Isosceles', 'Scalene', 'Equilateral', 'Right-angled'],
    correctAnswer: 'Equilateral',
    concept: 'Geometry',
  },
   {
    id: 'math_q4',
    question: 'What is the next prime number after 7?',
    options: ['9', '10', '11', '12'],
    correctAnswer: '11',
    concept: 'Number Theory',
  },
  {
    id: 'math_q5',
    question: 'What is the square root of 64?',
    options: ['6', '7', '8', '9'],
    correctAnswer: '8',
    concept: 'Algebra',
  },

  // History
  {
    id: 'hist_q1',
    question: 'In what year did the World War II end?',
    options: ['1942', '1945', '1950', '1939'],
    correctAnswer: '1945',
    concept: 'World History',
  },
  {
    id: 'hist_q2',
    question: 'Who was the first President of the United States?',
    options: ['Abraham Lincoln', 'Thomas Jefferson', 'George Washington', 'John Adams'],
    correctAnswer: 'George Washington',
    concept: 'US History',
  },
  {
    id: 'hist_q3',
    question: 'The ancient city of Mohenjo-Daro is located in which modern-day country?',
    options: ['India', 'Afghanistan', 'Iran', 'Pakistan'],
    correctAnswer: 'Pakistan',
    concept: 'Ancient History',
  },
   {
    id: 'hist_q4',
    question: 'Who was the founder of the Mughal Empire in India?',
    options: ['Akbar', 'Babur', 'Humayun', 'Shah Jahan'],
    correctAnswer: 'Babur',
    concept: 'World History',
  },
  {
    id: 'hist_q5',
    question: 'The Renaissance began in which European country?',
    options: ['France', 'Spain', 'Italy', 'Germany'],
    correctAnswer: 'Italy',
    concept: 'European History',
  },

  // Geography
  {
    id: 'geo_q1',
    question: 'What is the capital of Japan?',
    options: ['Beijing', 'Seoul', 'Tokyo', 'Bangkok'],
    correctAnswer: 'Tokyo',
    concept: 'World Capitals',
  },
  {
    id: 'geo_q2',
    question: 'Which is the longest river in the world?',
    options: ['Amazon River', 'Nile River', 'Yangtze River', 'Mississippi River'],
    correctAnswer: 'Nile River',
    concept: 'Physical Geography',
  },
   {
    id: 'geo_q3',
    question: 'What is the largest desert in the world?',
    options: ['Sahara Desert', 'Arabian Desert', 'Gobi Desert', 'Antarctic Polar Desert'],
    correctAnswer: 'Antarctic Polar Desert',
    concept: 'Physical Geography',
  },
   {
    id: 'geo_q4',
    question: 'Mount Everest is located in which mountain range?',
    options: ['The Andes', 'The Rockies', 'The Himalayas', 'The Alps'],
    correctAnswer: 'The Himalayas',
    concept: 'Physical Geography',
  },
  {
    id: 'geo_q5',
    question: 'Which country is known as the Land of the Rising Sun?',
    options: ['China', 'South Korea', 'Japan', 'Thailand'],
    correctAnswer: 'Japan',
    concept: 'Cultural Geography',
  }
];
