import React from "react";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="w-full gap-10 lgl:gap-20"
    >
      <div className="w-full lgl:w-full lgl:mt-5">
        <div className="mt-14 w-full flex flex-col gap-6">
          <div className="overflow-x-hidden flex flex-row gap-40">
            <p className="text-lg text-justify font-large">
              I worked various jobs during university where I gained many
              valuable experiences working in teams. These experiences helped me
              develop strong communication and collaboration skills, which are
              essential for a successful career in software development. I am
              eager to apply these skills in a professional setting and
              contribute to the success of a dynamic team.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Experience;
