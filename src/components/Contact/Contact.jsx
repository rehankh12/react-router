import React from "react";

function Contact() {
  return (
    <>
      <div className="relative flex justify-center items-center min-h-175 max-w-7xl mx-auto bg-white ">
        <div className="my-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div className="p-6 bg-gray-100 rounded-lg w-full">
              <h1 className="font-extrabold text-4xl tracking-tight">
                Get in touch:
              </h1>
              <h2 className="text-gray-600 font-medium text-normal text-xl py-2">
                Fill in the form to start a conversation
              </h2>
              <div className="flex items-center mt-8 text-gray-600">
                <svg
                  fill="none"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  viewBox="0 0 24 24"
                  className="w-8 h-8 text-gray-500"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <div className="ml-4 tracking-wide font-semibold text-md">
                  Acme Inc, Street, State, Postal Code
                </div>
              </div>
              <div className="flex items-center mt-2 text-gray-600">
                <svg
                  fill="none"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  viewBox="0 0 24 24"
                  className="w-8 h-8 text-gray-500"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <div className="font-semibold ml-4 tracking-wide text-md">
                  +91 1234567890
                </div>
              </div>
              <div className="flex items-center text-gray-600 mt-2">
                <svg
                  fill="none"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  viewBox="0 0 24 24"
                  className="w-8 h-8 text-gray-500"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <div className="ml-4 tracking-wide font-semibold text-md">
                  info@acme.org
                </div>
              </div>
            </div>
            <form className="flex flex-col justify-center w-full p-6">
              <div className="flex flex-col">
                <label for="name" className="hidden">
                  Full Name
                </label>
                <input
                  type="name"
                  name="name"
                  id="name"
                  placeholder="Full Name"
                  className="w-full border border-gray-400 text-gray-800 bg-white font-semibold focus:outline-none focus:border-orange-500 mt-2 p-3 rounded-lg"
                />
              </div>
              <div className="flex flex-col">
                <label for="email" className="hidden">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Email"
                  className="w-full border border-gray-400 text-gray-800 bg-white font-semibold focus:outline-none focus:border-orange-500 mt-2 p-3 rounded-lg"
                />
              </div>
              <div className="flex flex-col">
                <label for="tel" className="hidden">
                  Number
                </label>
                <input
                  type="tel"
                  name="tel"
                  id="tel"
                  placeholder="Mobile Number"
                  className="w-full border border-gray-400 text-gray-800 bg-white font-semibold focus:outline-none focus:border-orange-500 mt-2 p-3 rounded-lg"
                />
              </div>
              <button
                type="submit"
                className="bg-orange-700 mt-2 p-2 rounded-lg text-white font-bold hover:bg-orange-600 w-full transition ease-in-out duration-300"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;
