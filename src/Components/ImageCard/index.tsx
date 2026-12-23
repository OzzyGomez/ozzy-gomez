import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import clsx from 'clsx';
import React, { ReactNode, HTMLProps } from 'react';
import { Link, LinkProps } from 'react-router-dom';

interface ImageCardProps extends HTMLProps<HTMLDivElement> {
  image?: string;
  title?: string;
  subtitle?: string;
  aspectRatio?: number | string;
  description?: ReactNode;
  to?: LinkProps['to'];
  /** External link, opened in a new tab. */
  href?: string;
  /** Small label pinned to the top-left corner, e.g. "Coming soon". */
  badge?: string;
}

const ImageCard = ({
  image = 'https://placehold.co/600x400',
  title,
  subtitle,
  to,
  href,
  badge,
  aspectRatio = 4 / 5,
  description,
  className,
  ...props
}: ImageCardProps) => {
  const ImageCardBase = (
    <div
      className={clsx(
        className,
        'group rounded-3xl p-4 flex flex-col justify-end items-start relative overflow-hidden',
      )}
      style={{
        background: `url(${image}) no-repeat center center/cover`,
        aspectRatio,
      }}
      {...props}
    >
      {href && (
        <span
          className="absolute top-4 right-4 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
          aria-hidden="true"
        >
          <FontAwesomeIcon icon="arrow-up-right-from-square" />
        </span>
      )}
      {badge && (
        <span className="absolute top-4 left-4 border border-white text-white text-xs tracking-widest uppercase px-2 py-1">
          {badge}
        </span>
      )}
      {(title || subtitle) && (
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
      )}
      {title && <h2 className="relative text-4xl text-white">{title}</h2>}
      {subtitle && (
        <h3 className="relative font-light text-neutral-200 italic">
          {subtitle}
        </h3>
      )}
      {description && (
        <div className="p-4 hidden absolute top-0 left-0 right-0 bottom-0 bg-black/50 group-hover:flex justify-center items-center text-white">
          {description}
        </div>
      )}
    </div>
  );

  if (to) return <Link to={to}>{ImageCardBase}</Link>;
  if (href)
    return (
      <a href={href} target="_blank" rel="noreferrer">
        {ImageCardBase}
      </a>
    );
  return ImageCardBase;
};

export default ImageCard;
