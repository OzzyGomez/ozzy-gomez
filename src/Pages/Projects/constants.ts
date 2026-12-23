import LakeRunImage from '../../Assets/lake-run-2.jpeg';
import RunOutfitImage from '../../Assets/run-outfit.jpeg';
import BlackAndWhiteImage from '../../Assets/blackandwhite.jpg';
import BeachImage from '../../Assets/beach.jpg';

export interface Project {
  title: string;
  subtitle: string;
  image: string;
  /** Internal route */
  to?: string;
  /** External link */
  href?: string;
  badge?: string;
}

export const projects: Project[] = [
  {
    title: 'Fitness',
    subtitle: 'Workouts and runs on Strava',
    image: LakeRunImage,
    href: 'https://www.strava.com/athletes/61524944',
  },
  {
    title: 'My Cut',
    subtitle: 'Jan 1 – Apr 1. Follow along.',
    image: RunOutfitImage,
    to: '/projects/cut',
  },
  {
    title: 'Recipes',
    subtitle: 'High protein, low calorie takes on popular dishes',
    image: BlackAndWhiteImage,
    to: '/projects/recipes',
  },
  {
    title: 'Photography',
    subtitle: 'Collections on Pixieset',
    image: BeachImage,
    href: 'https://ozzygomez.pixieset.com/',
  },
];
