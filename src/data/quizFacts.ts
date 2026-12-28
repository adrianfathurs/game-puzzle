import spaceImg from '@/assets/art/puzzle-space.svg';
import oceanImg from '@/assets/art/puzzle-ocean.svg';
import animalsImg from '@/assets/art/puzzle-animals.svg';
import dinosaursImg from '@/assets/art/puzzle-dinosaurs.svg';

export interface QuizFact {
  text: string;
  answer: boolean;
  image: string;
  /** Friendly one-liner shown after answering. */
  note: string;
}

/** Ten original, kid-friendly true/false facts (ages 4–9). */
export const QUIZ_FACTS: QuizFact[] = [
  {
    text: 'Penguins can fly in the sky!',
    answer: false,
    image: oceanImg,
    note: 'Penguins swim super fast, but they cannot fly!',
  },
  {
    text: 'The Sun is a giant glowing star!',
    answer: true,
    image: spaceImg,
    note: 'Yes! The Sun is our closest star.',
  },
  {
    text: 'Elephants can jump like bunnies!',
    answer: false,
    image: animalsImg,
    note: 'Elephants are too heavy to jump — but they can run!',
  },
  {
    text: 'Some dinosaurs ate only plants!',
    answer: true,
    image: dinosaursImg,
    note: 'Right! Plant-eaters like Brachiosaurus munched leaves.',
  },
  {
    text: 'Octopuses have three hearts!',
    answer: true,
    image: oceanImg,
    note: 'Amazing! Octopuses really have three hearts.',
  },
  {
    text: 'The Moon is made of cheese!',
    answer: false,
    image: spaceImg,
    note: 'The Moon is made of rock, not cheese!',
  },
  {
    text: 'A giraffe has a very long neck!',
    answer: true,
    image: animalsImg,
    note: 'Yes! A giraffe neck can be taller than you!',
  },
  {
    text: 'Dinosaurs are still alive today!',
    answer: false,
    image: dinosaursImg,
    note: 'Dinosaurs lived long, long ago — birds are their cousins!',
  },
  {
    text: 'Fish need water to breathe!',
    answer: true,
    image: oceanImg,
    note: 'Right! Fish use gills to breathe underwater.',
  },
  {
    text: 'Rockets travel to space!',
    answer: true,
    image: spaceImg,
    note: 'Yes! Rockets zoom up high above the clouds!',
  },
];

export const QUIZ_TOTAL_SECONDS = 180;
