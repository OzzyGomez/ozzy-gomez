import React, { useEffect, useRef, useState } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './Pages/Home';
import Music from './Pages/Music';
import Photos from './Pages/Photos';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Recipes from './Pages/Recipes';
import Recipe from './Pages/Recipe';
import Cut from './Pages/Cut';
import Games from './Pages/Games';
import { library } from '@fortawesome/fontawesome-svg-core';
import { fab } from '@fortawesome/free-brands-svg-icons';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { far } from '@fortawesome/free-regular-svg-icons';
import Projects from './Pages/Projects';
import SonicGif from './Assets/sonic.gif';
import { usePageViews } from './analytics';

library.add(fab, fas, far);

/** Runs on every route change: scroll to the top and count the page view. */
function RouteEffects() {
  const location = useLocation();
  usePageViews();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return null;
}

const App = () => {
  const [showRunner, setShowRunner] = useState(false);
  const inputRef = useRef('');
  const resetTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const secret = 'runner';
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key.length !== 1) return; // ignore Shift, Arrow keys, etc.
      inputRef.current = (inputRef.current + event.key.toLowerCase()).slice(
        -secret.length,
      );

      if (inputRef.current === secret) {
        setShowRunner(true);
        clearTimeout(hideTimeoutRef.current);
        hideTimeoutRef.current = setTimeout(() => setShowRunner(false), 6000); // Hide after 6s
        inputRef.current = '';
      }

      // Forget partial input after 3s without a keypress
      clearTimeout(resetTimeoutRef.current);
      resetTimeoutRef.current = setTimeout(() => (inputRef.current = ''), 3000);
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
      clearTimeout(resetTimeoutRef.current);
      clearTimeout(hideTimeoutRef.current);
    };
  }, []);

  return (
    <HashRouter basename="/">
      <RouteEffects />
      {showRunner && (
        <img
          src={SonicGif}
          alt="runner"
          className="fixed z-50 bottom-0 right-0 animate-runner w-40 runner-gif"
        />
      )}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/photos" element={<Photos />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/music" element={<Music />} />
        <Route path="/projects/cut" element={<Cut />} />
        <Route path="/projects/games" element={<Games />} />
        <Route path="/projects/recipes" element={<Recipes />} />
        <Route path="/projects/recipes/:slug" element={<Recipe />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
