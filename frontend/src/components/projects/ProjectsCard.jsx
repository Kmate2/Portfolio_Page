import { BsGithub } from "react-icons/bs";
import { FaGlobe } from "react-icons/fa";

const ProjectsCard = ({
  title,
  tagline,
  description,
  features = [],
  stack = [],
  src,
  githubLink,
  websiteLink,
}) => {
  return (
    <div className="w-full p-5 xl:px-12 h-auto xl:py-10 rounded-2xl shadow-shadowOne flex flex-col bg-gradient-to-r from-bodyColor to-[#202327] group hover:bg-gradient-to-b hover:from-gray-900 hover:to-gray-900 transition-colors duration-1000">
      <div className="w-full h-60 overflow-hidden rounded-lg">
        <img
          className="w-full h-full object-cover group-hover:scale-110 duration-300 cursor-pointer"
          src={src}
          alt={title}
        />
      </div>

      <div className="w-full mt-6 flex flex-col gap-4 text-gray-300">
        <div className="flex items-center justify-between">
          <h3 className="text-lg uppercase text-designColor font-semibold">
            {title}
          </h3>
          <div className="flex gap-3">
            {githubLink && (
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl w-10 h-10 rounded-full bg-black inline-flex justify-center items-center text-gray-400 hover:text-designColor duration-300"
              >
                <BsGithub />
              </a>
            )}
            {websiteLink && (
              <a
                href={websiteLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl w-10 h-10 rounded-full bg-black inline-flex justify-center items-center text-gray-400 hover:text-designColor duration-300"
              >
                <FaGlobe />
              </a>
            )}
          </div>
        </div>

        {tagline && <p className="text-sm italic text-gray-400">{tagline}</p>}

        <p className="text-sm leading-relaxed">{description}</p>

        {features.length > 0 && (
          <ul className="list-disc list-inside text-sm text-gray-400 space-y-1">
            {features.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        )}

        {stack.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {stack.map((tech, index) => (
              <span
                key={index}
                className="text-xs px-3 py-1 rounded-full bg-gray-800 text-designColor border border-gray-700"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsCard;
