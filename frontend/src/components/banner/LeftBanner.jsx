import React from "react";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import Media from "./Media";

const LeftBanner = () => {
  const [text] = useTypewriter({
    words: ["Physicist", "Full‑Stack Developer"],
    loop: true,
    typeSpeed: 70,
    deleteSpeed: 50,
    delaySpeed: 1000,
  });
  return (
    <div className="w-full lgl:w-full flex flex-col gap-20">
      <div className="flex flex-col gap-5">
        <h1 className="text-3xl font-bold text-white">
          I'm a <span className="text-designColor">{text}</span>
          <Cursor
            cursorBlinking="false"
            cursorStyle="|"
            cursorColor="#4db33d"
          />
        </h1>
      </div>
      <Media />
    </div>
  );
};

export default LeftBanner;
