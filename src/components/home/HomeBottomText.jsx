import React from "react";
import { Link } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-[font1] flex items-center justify-center gap-2 ">
      <div className="border-5 border-white rounded-full uppercase leading-[7vw] px-10 py-1 pt-3 pb-0">
        <Link to="/projects" className="text-[6vw] ">
          Projects
        </Link>
      </div>
      <div className="border-5 border-white rounded-full uppercase leading-[7vw] px-10 py-1 pt-3 pb-0">
        <Link to="/agence" className="text-[6vw] ">
          About Me
        </Link>
      </div>
    </div>
  );
};

export default HomeBottomText;
