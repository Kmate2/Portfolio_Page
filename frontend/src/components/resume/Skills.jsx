import React from "react";
import { motion } from "framer-motion";
import { DiJavascript, DiCss3, DiJava } from "react-icons/di";
import { RiReactjsFill } from "react-icons/ri";
import { SiMongodb, SiExpress } from "react-icons/si";
import { FaNodeJs, FaPython } from "react-icons/fa";
import {
  SiSpringboot,
  SiFlask,
  SiPostgresql,
  SiTypescript,
  SiDocker,
} from "react-icons/si";

const Skills = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="w-full gap-10 lgl:gap-20"
    >
      <div className="w-full lgl:w-full lgl:mt-5">
        <div className="py-12 font-titleFont flex flex-col gap-4">
          <h2 className="text-2xl md:text-4xl font-bold">Summary</h2>
        </div>

        <div className="mt-14 w-full flex flex-col gap-6">
          <div className="overflow-x-hidden flex flex-row gap-40">
            <p className="text-lg text-justify font-large">
              With a background in physics, I bring an experimenter’s mindset to
              software—hypothesize, build, measure, refine. I enjoy pairing
              solid backend engineering with clean, user-friendly design. Years
              in physics taught me to break down problems, test ideas quickly,
              and ship reliable, scalable apps. I care about performance,
              clarity, and thoughtful UX—making things that not only work, but
              feel great to use.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full lgl:w-full lgl:mt-10">
        <div className="py-12 font-titleFont flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px] uppercase">
            Tech Stack
          </p>
          <h2 className="text-2xl md:text-4xl font-bold">Development Skill</h2>
        </div>

        <div className="mt-3 w-full flex flex-col">
          <div className="flex flex-row flex-wrap gap-16 md:gap-16 lgl:gap-16">
            <p className="text-5xl text-SqlColor">
              <DiJava aria-hidden="true" />
              <span className="text-lg uppercase flex justify-center font-large text-skillsColor">
                Java
              </span>
            </p>

            <p className="text-5xl text-JsColor">
              <DiJavascript aria-hidden="true" />
              <span className="text-lg uppercase flex justify-center font-large text-skillsColor">
                JS
              </span>
            </p>

            <p className="text-5xl text-pythonColor">
              <FaPython className="lgl:ms-2" aria-hidden="true" />
              <span className="text-lg uppercase flex justify-center font-large text-skillsColor">
                Python
              </span>
            </p>

            <p className="text-5xl text-SpringColor">
              <SiSpringboot className="ms-8" aria-hidden="true" />
              <span className="text-lg uppercase flex justify-center font-large text-skillsColor">
                Spring Boot
              </span>
            </p>

            <p className="text-5xl text-FlaskColor">
              <SiFlask aria-hidden="true" />
              <span className="text-lg uppercase flex justify-center font-large text-skillsColor">
                Flask
              </span>
            </p>

            <p className="text-5xl text-nodejsColor">
              <SiExpress className="ms-2 md:ms-2 lgl:ms-2" aria-hidden="true" />
              <span className="text-lg uppercase flex justify-center font-large text-skillsColor">
                Express
              </span>
            </p>

            <p className="text-5xl text-reactColor">
              <RiReactjsFill aria-hidden="true" />
              <span className="text-lg uppercase flex justify-center font-large text-skillsColor">
                React
              </span>
            </p>

            <p className="text-5xl text-TypescriptColor">
              <SiTypescript className="ms-5" aria-hidden="true" />
              <span className="text-lg uppercase flex justify-center font-large text-skillsColor">
                TypeScript
              </span>
            </p>

            <p className="text-5xl text-nodejsColor">
              <FaNodeJs aria-hidden="true" />
              <span className="text-lg uppercase flex justify-center font-large text-skillsColor">
                Node
              </span>
            </p>

            <p className="text-5xl text-PostgresColor">
              <SiPostgresql className="ms-5" aria-hidden="true" />
              <span className="text-lg uppercase flex justify-center font-large text-skillsColor">
                PostgreSQL
              </span>
            </p>

            <p className="text-5xl text-designColor">
              <SiMongodb className="ms-2 md:ms-2 lgl:ms-2" aria-hidden="true" />
              <span className="text-lg uppercase flex justify-center font-large text-skillsColor">
                Mongo
              </span>
            </p>

            <p className="text-5xl text-DockerColor">
              <SiDocker className="ms-3" aria-hidden="true" />
              <span className="text-lg uppercase flex justify-center font-large text-skillsColor">
                Docker
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="w-full lgl:w-full lgl:mt-16">
        <div className="py-12 font-titleFont flex flex-col gap-4">
          <h2 className="text-2xl md:text-4xl font-bold">
            Tools &amp; Technologies
          </h2>
        </div>

        <div className="mt-14 w-full flex flex-col gap-6">
          <div className="overflow-x-hidden flex flex-row flex-wrap gap-6 md:gap-6 lgl:gap-6">
            <p className="text-lg text-skillsColor bannerIcon sm:w-full md:w-1/4 lgl:w-1/4">
              VS Code
            </p>
            <p className="text-lg text-skillsColor bannerIcon sm:w-full md:w-1/6 lgl:w-1/6">
              IntelliJ IDEA
            </p>
            <p className="text-lg text-skillsColor bannerIcon sm:w-full md:w-1/4 lgl:w-1/4">
              PyCharm
            </p>
            <p className="text-lg text-skillsColor bannerIcon sm:w-full md:w-1/4 lgl:w-1/4">
              Jupyter Notebook
            </p>
            <p className="text-lg text-skillsColor bannerIcon sm:w-full md:w-1/4 lgl:w-1/4">
              DBeaver
            </p>
            <p className="text-lg text-skillsColor bannerIcon sm:w-full md:w-1/4 lgl:w-1/4">
              pgAdmin
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Skills;
