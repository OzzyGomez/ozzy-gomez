import React, { ReactNode } from 'react';

interface PageHeadingProps {
  title: string;
  subtitle?: ReactNode;
}

/** The title block every page uses, so they all look the same. */
const PageHeading = ({ title, subtitle }: PageHeadingProps) => (
  <div className="text-center mb-10">
    <h1 className="text-3xl font-light tracking-widest uppercase">{title}</h1>
    {subtitle && <p className="font-light text-neutral-500 mt-2">{subtitle}</p>}
  </div>
);

export default PageHeading;
