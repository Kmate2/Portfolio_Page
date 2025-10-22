import React from "react";
import { motion } from "framer-motion";
import ResumeCard from "./ResumeCard";

const Education = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="w-full"
    >
      <div>
        <div className="py-6 lgl:py-12 mt-9 lgl:mt-9 font-titleFont flex flex-col gap-4">
          <h2 className="text-2xl md:text-4xl font-bold">
            Educational Qualification
          </h2>
        </div>
        <div className="mt-6 lgl:mt-4 w-full h-[1000px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Codecool Hungary"
            subTitle="(Budapest, 2024–Now)"
            des="Full‑Stack Developer Course"
          />
          <ResumeCard
            title="Eötvös Loránd University (ELTE)"
            subTitle="(Budapest, 2021–2024)"
            des="Faculty of Science — BSc in Physics"
          />
          <ResumeCard
            title="Kürt Alapítványi Gimnázium"
            subTitle="(Budapest, 2016–2021)"
            des="High School Diploma"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Education;
