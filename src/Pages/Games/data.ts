// Games shown on the Games page. Add a new entry to showcase another game.

import CaseohImage from '../../Assets/caseoh-save-the-world.jpg';

export interface Game {
  title: string;
  description: string;
  link: string;
  /** Landscape screenshot of the game. */
  image: string;
  tags: string[];
}

export const games: Game[] = [
  {
    title: 'CaseOh Save the World',
    description:
      'A pixel-art browser game based around the streamer CaseOh and his memes. Save the world by defeating the nutritionist foods trying to take it over.',
    link: 'https://www.caseohsavestheworld.com/',
    image: CaseohImage,
    tags: ['Browser', 'Pixel art'],
  },
];
