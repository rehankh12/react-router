import React from "react";
import { Link } from "react-router-dom";
import home1 from "../../assets/home1.png";
import home2 from "../../assets/home2.png";

function Home() {
  return (
    <>
      <div className="w-full mx-auto max-w-7xl">
        <div className="flex flex-col min-[751px]:flex-row  justify-between m-5 p-5">
          <div>
            <img
              src={home1}
              alt="Home Image"
              className="min-[751px]:w-180 w-full"
            />
          </div>

          <div className="flex flex-col sm:mt-1 mt-8 justify-center items-center space-y-8 sm:text-right">
            <h2 className="font-bold sm:text-5xl text-4xl">
              Download Now
              <span className=" block text-4xl">Lorem Ipsum</span>
            </h2>
            <Link
              to="/"
              className="inline-flex px-6 py-4 rounded-lg bg-orange-700 text-white"
            >
              <svg
                fill="white"
                width="24"
                height="24"
                xmlns="http://www.w3.org/2000/svg"
                fillRule="evenodd"
                clipRule="evenodd"
              >
                <path d="M1.571 23.664l10.531-10.501 3.712 3.701-12.519 6.941c-.476.264-1.059.26-1.532-.011l-.192-.13zm9.469-11.56l-10.04 10.011v-20.022l10.04 10.011zm6.274-4.137l4.905 2.719c.482.268.781.77.781 1.314s-.299 1.046-.781 1.314l-5.039 2.793-4.015-4.003 4.149-4.137zm-15.854-7.534c.09-.087.191-.163.303-.227.473-.271 1.056-.275 1.532-.011l12.653 7.015-3.846 3.835-10.642-10.612z" />
              </svg>
              &nbsp; Download now
            </Link>
          </div>
        </div>
        <div className="flex items-center justify-center m-5 p-5">
          <img src={home2} className="min-[751px]:w-120 w-full" />
        </div>
        <h1 className="text-gray-700 font-medium text-2xl min-[751px]:text-5xl text-center py-10">
          Learning React Development
        </h1>
      </div>
    </>
  );
}

export default Home;
