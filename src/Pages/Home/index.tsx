import React, { useState, useEffect, useRef } from 'react';
// import classes from './Home.module.css';
import Page from '../../Components/Page';
import MoonImage from '../../Assets/moon.jpeg';
import LosGuaposImage from '../../Assets/los-guapos.jpeg';

const Home = () => {
  const [image, setImage] = useState(MoonImage);
  const inputRef = useRef('');

  useEffect(() => {
    const secret = 'guapo';
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key.length !== 1) return; // ignore Shift, Arrow keys, etc.
      inputRef.current = (inputRef.current + event.key.toLowerCase()).slice(
        -secret.length
      );

      if (inputRef.current === secret) {
        setImage(LosGuaposImage);
        inputRef.current = '';
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  return (
    <div>
      {/* TODO: delete when video is added */}
      <div
        className="fixed top-0 left-0 w-screen h-screen -z-50"
        style={{
          background: `url(${image}) no-repeat center center/cover `,
        }}
      />
      <div className="relative h-dvh w-full overflow-hidden flex">
        {/* <div className={classes['video-background']}>
          <div className={classes['video-foreground']}>
            <iframe
              width="560"
              height="315"
              src="https://www.youtube.com/embed/kmSD990jyII?controls=0&rel=0&autoplay=1&loop=1&mute=1&showinfo=0&playlist=kmSD990jyII"
              title="video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div> */}
        <Page titlePosition="left" color="white" />
      </div>
    </div>
  );
};

export default Home;
