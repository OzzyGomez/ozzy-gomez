import LakeRunImage from '../../Assets/lake-run.jpeg';
import MoonImage from '../../Assets/moon.jpeg';
import NikeRunImage from '../../Assets/nike-run.jpeg';
import RunOutfitImage from '../../Assets/run-outfit.jpeg';
import BeachImage from '../../Assets/beach.jpg';
import BlackAndWhiteImage from '../../Assets/blackandwhite.jpg';
import DowntownChicagoImage from '../../Assets/chicagodowntownchristmas.jpg';

export interface Photo {
  image: string;
  caption: string;
  detail?: string;
}

export const photos: Photo[] = [
  {
    image: LakeRunImage,
    caption: 'Running on the lakefront in the summer.',
  },
  {
    image: DowntownChicagoImage,
    caption: 'Downtown Chicago in December.',
  },
  {
    image: MoonImage,
    caption: 'Picnic at the park.',
  },
  {
    image: NikeRunImage,
    caption: 'Nike run event for the 13.1 Bank of America Half Marathon.',
    detail: '3 miles followed by food, drinks and music.',
  },
  {
    image: BeachImage,
    caption: 'Walking down Malibu beach.',
  },
  {
    image: RunOutfitImage,
    caption: 'Just a casual running outfit. Felt cute might delete later.',
  },
  {
    image: BlackAndWhiteImage,
    caption: 'Just a super candid photo.',
  },
];
