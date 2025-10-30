import React, { useState } from "react";
import Title from "../layouts/Title";
import Education from "./Education";
import Skills from "./Skills";
import Experience from "./Experience";

const TABS = {
  EDUCATION: "education",
  SKILLS: "skills",
  EXPERIENCE: "experience",
};

const Resume = () => {
  const [activeTab, setActiveTab] = useState(TABS.EDUCATION);

  const isActive = (tab) =>
    activeTab === tab ? "border-designColor rounded-lg" : "border-transparent";

  return (
    <section id="resume" className="w-full py-20 border-b-[1px] border-b-black">
      <div className="flex justify-center items-center text-center">
        <Title title="" des="My Resume" />
      </div>

      <div>
        <ul className="w-full grid grid-cols-1 md:grid-cols-3 xl:grid-cols-3">
          <li
            className={`${isActive(
              TABS.EDUCATION
            )} resumeLi flex items-center justify-center`}
          >
            <button
              type="button"
              className="w-full h-full flex items-center justify-center text-center focus:outline-none"
              onClick={() => setActiveTab(TABS.EDUCATION)}
            >
              Education
            </button>
          </li>

          <li
            className={`${isActive(
              TABS.SKILLS
            )} resumeLi flex items-center justify-center`}
          >
            <button
              type="button"
              className="w-full h-full flex items-center justify-center text-center focus:outline-none"
              onClick={() => setActiveTab(TABS.SKILLS)}
            >
              Professional Skills
            </button>
          </li>

          <li
            className={`${isActive(
              TABS.EXPERIENCE
            )} resumeLi flex items-center justify-center`}
          >
            <button
              type="button"
              className="w-full h-full flex items-center justify-center text-center focus:outline-none"
              onClick={() => setActiveTab(TABS.EXPERIENCE)}
            >
              Experience
            </button>
          </li>
        </ul>
      </div>

      {activeTab === TABS.EDUCATION && <Education />}
      {activeTab === TABS.SKILLS && <Skills />}
      {activeTab === TABS.EXPERIENCE && <Experience />}
    </section>
  );
};

export default Resume;
