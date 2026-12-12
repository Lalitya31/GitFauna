
export interface Character {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  available: boolean;
}

export const characters: Character[] = [
  {
    id: 'BlackSwan',
    name: 'Black Swan',
    description: 'Graceful, mysterious and quietly extraordinary.',
    category: 'Birds',
    image: 'characters/BlackSwan.gif',
    available: true,
  },
{
    id: 'Frog',
    name: 'Frog',
    description: 'A cheerful and energetic little frog.',
    category: 'Amphibians',
    image: 'characters/Frog.gif',
    available: true,
},
{
    id: 'Koi',
    name: 'Koi',
    description: 'A cheerful and energetic little fish.',
    category: 'Fish',
    image: 'characters/Koi.gif',
    available: true,
},
];
