import React, { useRef } from "react";

const Agence = () => {
  const imageDivRef = useRef(null);
  return (
    <div>
      <div className="section1">
        {/* -----------Div for images--------------- */}
        <div
          ref={imageDivRef}
          className="h-[20vw] overflow-hidden rounded-4xl w-[15vw] absolute top-96 left-[30vw] bg-red-700"
        >
          <img
            className="h-full object-cover w-full "
            src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7"
            alt=""
          />
        </div>
        {/*-------------- Div for text-------------- */}
        <div className="font-[font2] relative text-white">
          <div className="mt-[55vh]">
            <h1 className="text-[19vw] uppercase leading-[17vw] text-center ">
              Soixan7e Douze
            </h1>
          </div>
          <div className="pl-[40%]  mt-20">
            <p className="text-6xl ">
              &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Notre curiosité nourrit
              notre créativité. On reste humbles et on dit non aux gros egos,
              même le vôtre. Une marque est vivante. Elle a des valeurs, une
              personnalité, une histoire. Si on oublie ça, on peut faire de bons
              chiffres à court terme, mais on la tue à long terme. C’est pour ça
              qu’on s’engage à donner de la perspective, pour bâtir des marques
              influentes.
            </p>
          </div>
        </div>
      </div>
      <div className="section2 h-screen"></div>
    </div>
  );
};

export default Agence;
