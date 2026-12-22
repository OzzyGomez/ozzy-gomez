import React, { HTMLProps } from 'react';
import clsx from 'clsx';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';
import { socials } from '../../constants/socials';

interface FooterProps extends HTMLProps<HTMLDivElement> {}

const Footer = ({ className, ...props }: FooterProps) => {
  return (
    <footer className={clsx(className, 'text-center font-lg')} {...props}>
      <div className="flex justify-between items-center flex-col-reverse sm:flex-row gap-2 sm:gap-0">
        <div>&copy; {new Date().getFullYear()} Ozzy Gomez</div>
        <div className="flex gap-6">
          <Link to="/contact" title="Contact" className="hover:opacity-50">
            <FontAwesomeIcon icon="envelope" size="lg" />
          </Link>
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              title={social.label}
              aria-label={social.label}
              target="_blank"
              rel="noreferrer"
              className="hover:opacity-50"
            >
              <FontAwesomeIcon icon={social.icon} size="lg" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
