import React from "react";
import Video from "./video";

const HomeHeroText = () => {
  return (
    <div className="font-[font2] pt-5 text-center">
      <div className="text-[7vw] uppercase leading-[8vw]">Hi 👋</div>
      <div className="text-[7vw] flex justify-center items-center uppercase leading-[8vw]">
        <div> It's </div>
        <div className="h-[8vw] rounded-full overflow-hidden">
          <Video />
        </div>{" "}
        <div>Md. Mehedi Hasan</div>
      </div>
      <div className="text-[7vw] uppercase leading-[8vw]">
        Welcome to my portfolio
      </div>
    </div>
  );
};

export default HomeHeroText;
