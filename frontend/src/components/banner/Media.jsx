import React from "react";
import { FaLinkedinIn } from "react-icons/fa";
import { SiGithub, SiGmail } from "react-icons/si";

const Media = () => {
  return (
    <div className="flex flex-col md:flex-row lgl:flex-row xl:flex-row gap-6 md:gap-0 lgl:gap-0 justify-between">
      <div>
        <h2 className="text-base uppercase font-titleFont mb-4">Find me on</h2>
        <div className="flex gap-4">
          <span className="bannerIcon hover:text-githubColor">
            <a
              href="https://github.com/Kmate2"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my GitHub profile"
            >
              <SiGithub aria-hidden="true" />
            </a>
          </span>
          <span className="bannerIcon hover:text-gmailColor">
            <a
              href="mailto:kerekes3mate@gmail.com"
              aria-label="Send me an email"
            >
              <SiGmail aria-hidden="true" />
            </a>
          </span>
          <span className="bannerIcon hover:text-linkedIncolor">
            <a
              href="https://www.linkedin.com/in/máté-kerekes-26b836389/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my LinkedIn profile"
            >
              <FaLinkedinIn aria-hidden="true" />
            </a>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Media;
