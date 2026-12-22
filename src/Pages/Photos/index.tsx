import React, { useCallback, useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Page from '../../Components/Page';
import PageHeading from '../../Components/PageHeading';
import { photos } from './constants';

const Photos = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setOpenIndex((i) =>
        i === null ? i : (i + delta + photos.length) % photos.length,
      ),
    [],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [openIndex, close, step]);

  const open = openIndex === null ? null : photos[openIndex];

  return (
    <Page>
      <PageHeading title="Photos" subtitle="Runs, food and city life." />

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
        {photos.map((photo, index) => (
          <button
            key={photo.image}
            type="button"
            onClick={() => setOpenIndex(index)}
            className="group relative block w-full mb-4 break-inside-avoid overflow-hidden rounded-3xl text-left"
          >
            <img
              src={photo.image}
              alt={photo.caption}
              loading="lazy"
              className="w-full h-auto block transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white font-light sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
              {photo.caption}
            </div>
          </button>
        ))}
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={open.caption}
          onClick={close}
          className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4 sm:p-10 text-white"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 p-2 hover:opacity-50"
          >
            <FontAwesomeIcon icon="xmark" size="xl" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous photo"
            className="absolute left-2 sm:left-6 p-2 hover:opacity-50"
          >
            <FontAwesomeIcon icon="chevron-left" size="xl" />
          </button>
          <img
            src={open.image}
            alt={open.caption}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[80vh] max-w-full rounded-3xl object-contain"
          />
          <div
            className="mt-4 text-center font-light max-w-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <p>{open.caption}</p>
            {open.detail && (
              <p className="text-neutral-400 text-sm mt-1">{open.detail}</p>
            )}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next photo"
            className="absolute right-2 sm:right-6 p-2 hover:opacity-50"
          >
            <FontAwesomeIcon icon="chevron-right" size="xl" />
          </button>
        </div>
      )}
    </Page>
  );
};

export default Photos;
