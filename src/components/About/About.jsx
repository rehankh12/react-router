import React from "react";
import about1 from "../../assets/about1.png";

function About() {
  return (
    <>
      <div className="w-full bg-white">
        <div className="flex max-w-7xl mx-auto p-5 min-[751px]:flex-row flex-col py-10  items-center">
          <div className="py-5 min-[751px]:py-10 min-[751px]:w-1/3 w-full  ">
            <img
              src={about1}
              alt="Developer Logo"
              className="min-[751px]:w-110 w-full"
            />
          </div>
          <div className="px-5 min-[751px]:w-2/3 w-full ml-10">
            <h2 className="text-gray-900 font-bold text-2xl min-[751px]:text-4xl">
              React development is carried out by passionate developers
            </h2>
            <p className="text-gray-600 mt-6">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Atque
              quos consequuntur ea tempora iure, nemo placeat. Unde perferendis,
              quis nulla ut, quia tenetur dolorum porro voluptatibus facilis quo
              laudantium natus animi dolores consequuntur alias recusandae?
              Asperiores voluptate animi tempora? Minus officia modi quam.
              Dolores officia voluptatibus minima, numquam sunt culpa?
            </p>
            <p className="mt-4 text-gray-600">
              Nobis minus voluptatibus pariatur dignissimos libero quaerat iure
              expedita at? Asperiores nemo possimus nesciunt dicta veniam
              aspernatur quam mollitia.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;
