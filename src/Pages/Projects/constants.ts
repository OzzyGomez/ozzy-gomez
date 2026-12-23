import { IconProp } from '@fortawesome/fontawesome-svg-core';
import LakeRunImage from '../../Assets/lake-run-2.jpeg';
import RunOutfitImage from '../../Assets/run-outfit.jpeg';
import BlackAndWhiteImage from '../../Assets/blackandwhite.jpg';
import BeachImage from '../../Assets/beach.jpg';
import GamesImage from '../../Assets/caseoh-save-the-world-card.jpg';

export interface Project {
  title: string;
  subtitle: string;
  image: string;
  icon: IconProp;
  /** Internal route */
  to?: string;
  /** External link, opened in a new tab */
  href?: string;
}

export interface ProjectGroup {
  title: string;
  projects: Project[];
}

export const projectGroups: ProjectGroup[] = [
  {
    title: 'Creative',
    projects: [
      {
        title: 'Photography',
        subtitle: 'Collections on Pixieset',
        image: BeachImage,
        icon: 'camera',
        href: 'https://ozzygomez.pixieset.com/',
      },
      {
        title: 'Games',
        subtitle: "Games I've made",
        image: GamesImage,
        icon: 'gamepad',
        to: '/projects/games',
      },
    ],
  },
  {
    title: 'Fitness & Food',
    projects: [
      {
        title: 'Fitness',
        subtitle: 'Workouts and runs on Strava',
        image: LakeRunImage,
        icon: 'dumbbell',
        href: 'https://www.strava.com/athletes/61524944',
      },
      {
        title: 'My Cut',
        subtitle: 'Jan 1 – Apr 1. Follow along.',
        image: RunOutfitImage,
        icon: 'weight-scale',
        to: '/projects/cut',
      },
      {
        title: 'Recipes',
        subtitle: 'High protein, low calorie takes on popular dishes',
        image: BlackAndWhiteImage,
        icon: 'utensils',
        to: '/projects/recipes',
      },
    ],
  },
];
