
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
    image: 'characters/BlackSwan.png',
    available: true,
  },
];;
