import React from "react";
import { FaLinkedinIn } from "react-icons/fa";
import { SiGithub, SiGmail } from "react-icons/si";
import { contactImg } from "../../assets/index";

const ContactLeft = () => {
  return (
    <div className="w-full lgl:w-[35%] h-full bg-gradient-to-r from-[#1e2024] to-[#23272b] p-4 lgl:p-8 rounded-lg shadow-shadowOne flex flex-col gap-5 justify-center">
      <img
        className="w-full h-64 object-cover rounded-lg mb-2"
        src={contactImg}
        alt="Portrait of Kerekes Máté"
      />

      <div className="flex flex-col gap-1">
        <h3 className="text-3xl font-bold text-white">Kerekes Máté</h3>
        <p className="text-lg font-normal text-gray-400">
          Full-Stack Developer
        </p>

        <p className="text-base text-gray-400 tracking-wide text-justify">
          With a background in physics, I bring an experimenter’s mindset to
          software—hypothesize, build, measure, refine. I enjoy pairing solid
          backend engineering with clean, user-friendly design. I care about
          performance, clarity, and thoughtful UX—making things that not only
          work, but feel great to use.
        </p>

        <p className="text-base text-gray-400 flex items-center gap-2">
          Phone:
          <a
            className="text-lightText hover:text-designColor focus:outline-none focus:ring-2 focus:ring-designColor rounded-sm"
            href="tel:+36306588793"
          >
            06 30 658 8793
          </a>
        </p>

        <p className="text-base text-gray-400 flex items-center gap-2">
          Email:
          <a
            className="text-lightText hover:text-designColor focus:outline-none focus:ring-2 focus:ring-designColor rounded-sm"
            href="mailto:kerekes3mate@gmail.com"
          >
            kerekes3mate@gmail.com
          </a>
        </p>

        <p className="text-base text-gray-400 flex items-center gap-2">
          GitHub:
          <a
            className="text-lightText break-all hover:text-designColor focus:outline-none focus:ring-2 focus:ring-designColor rounded-sm"
            href="https://github.com/Kmate2"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/Kmate2
          </a>
        </p>
      </div>

      <div className="flex flex-col gap-0">
        <h2 className="text-base uppercase font-titleFont mb-4">Find me on</h2>

        <ul className="flex gap-4">
          <li>
            <a
              className="bannerIcon hover:text-githubColor focus:outline-none focus:ring-2 focus:ring-designColor rounded-md"
              href="https://github.com/Kmate2"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my GitHub profile"
            >
              <SiGithub aria-hidden="true" />
            </a>
          </li>

          <li>
            <a
              className="bannerIcon hover:text-gmailColor focus:outline-none focus:ring-2 focus:ring-designColor rounded-md"
              href="mailto:kerekes3mate@gmail.com"
              aria-label="Send me an email"
            >
              <SiGmail aria-hidden="true" />
            </a>
          </li>

          <li>
            <a
              className="bannerIcon hover:text-linkedIncolor focus:outline-none focus:ring-2 focus:ring-designColor rounded-md"
              href="https://www.linkedin.com/in/máté-kerekes-26b836389/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my LinkedIn profile"
            >
              <FaLinkedinIn aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ContactLeft;
