import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Page from '../../Components/Page';
import PageHeading from '../../Components/PageHeading';
import Button from '../../Components/Button';
import { CONTACT_EMAIL, socials } from '../../constants/socials';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <Page>
      <PageHeading
        title="Contact"
        subtitle="For collaborations or a good restaurant recommendation."
      />
      <div className="flex flex-col items-center gap-12 max-w-2xl mx-auto">
        <div className="text-center flex flex-col items-center gap-4">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-xl sm:text-2xl font-light underline underline-offset-8 decoration-1 hover:opacity-50 break-all"
          >
            {CONTACT_EMAIL}
          </a>
          <div className="flex gap-2">
            <Button size="sm" onClick={copyEmail}>
              <FontAwesomeIcon
                icon={copied ? 'check' : 'copy'}
                className="mr-2"
              />
              {copied ? 'Copied' : 'Copy email'}
            </Button>
          </div>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="group border-2 border-black p-4 flex items-center gap-4 hover:bg-black hover:text-white transition-colors"
            >
              <FontAwesomeIcon icon={social.icon} size="lg" fixedWidth />
              <div className="flex-1">
                <div>{social.label}</div>
                <div className="font-light text-sm text-neutral-500 group-hover:text-neutral-300">
                  {social.handle}
                </div>
              </div>
              <FontAwesomeIcon icon="arrow-up-right-from-square" size="sm" />
            </a>
          ))}
        </div>
      </div>
    </Page>
  );
};

export default Contact;
