import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-white  shadow ">
      <div className="mx-auto w-full max-w-7xl px-4 py-6">
        <div className="md:flex md:justify-between">
          <div className="mb-6 md:mb-0">
            <Link to="/" className="flex items-center">
              <img
                src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png"
                alt="Logo"
                className="h-16 mr-3"
              />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <h2 className="font-semibold text-sm text-gray-900 uppercase mb-6">
                Resources
              </h2>
              <ul className="text-gray-500 font-medium">
                <li className="mb-4">
                  <Link to="/" className="hover:underline">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="about" className="hover:underline">
                    About
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold mb-6 uppercase text-gray-900">
                Follow us
              </h2>
              <ul className="font-medium text-gray-500">
                <li className="mb-4 hover:underline">
                  <a href="https://github.com/rehankh12">Github</a>
                </li>
                <li className="hover:underline">
                  <a href="https://www.linkedin.com/in/mohammad-rehan-khan-a34483381">
                    Linkedin
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="font-semibold text-gray-900 uppercase mb-6 text-sm">
                Legal
              </h2>
              <ul className="text-gray-500 font-medium">
                <li className="mb-4 hover:underline">
                  <Link to="/">Privacy Policy</Link>{" "}
                </li>
                <li>
                  <Link to="/" className="hover:underline">
                    Terms &amp; Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <hr className="my-6 sm:mx-auto lg:my-8 border-gray-200"></hr>
        <div className="sm:flex sm:items-center sm:justify-between">
          <h2 className="text-sm text-gray-500 sm:text-center">
            &copy; 2026 Rehan Khan. All Rights Reserved
          </h2>
          <div className="flex mt-4 flex-wrap space-x-5 sm:mt-0 items-center ">
            <Link to="#" className="text-gray-500 hover:text-blue-500">
              <svg
                className="w-4 h-4 "
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 8 19"
              >
                <path
                  fillRule="evenodd"
                  d="M6.135 3H8V0H6.135a4.147 4.147 0 0 0-4.142 4.142V6H0v3h2v9.938h3V9h2.021l.592-3H5V3.591A.6.6 0 0 1 5.592 3h.543Z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
            <Link to="#" className="text-gray-500 hover:text-blue-500">
              <svg
                className="w-6 h-6 "
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M5.5 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM4 9h3v11H4V9Zm5 0h3v1.5c.5-1 1.5-1.7 3-1.7 3 0 4 2 4 4.5V20h-3v-6c0-1.5-.5-2.5-2-2.5s-2 1-2 2.5v6H9V9Z" />
              </svg>
            </Link>
            <Link to="#" className="text-gray-500 hover:text-black">
              <svg
                className="w-4 h-4"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 20 17"
              >
                <path
                  fillRule="evenodd"
                  d="M20 1.892a8.178 8.178 0 0 1-2.355.635 4.074 4.074 0 0 0 1.8-2.235 8.344 8.344 0 0 1-2.605.98A4.13 4.13 0 0 0 13.85 0a4.068 4.068 0 0 0-4.1 4.038 4 4 0 0 0 .105.919A11.705 11.705 0 0 1 1.4.734a4.006 4.006 0 0 0 1.268 5.392 4.165 4.165 0 0 1-1.859-.5v.05A4.057 4.057 0 0 0 4.1 9.635a4.19 4.19 0 0 1-1.856.07 4.108 4.108 0 0 0 3.831 2.807A8.36 8.36 0 0 1 0 14.184 11.732 11.732 0 0 0 6.291 16 11.502 11.502 0 0 0 17.964 4.5c0-.177 0-.35-.012-.523A8.143 8.143 0 0 0 20 1.892Z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
            <Link to="#" className="text-gray-500 hover:text-indigo-400">
              <svg
                className="w-4 h-4"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 .333A9.911 9.911 0 0 0 6.866 19.65c.5.092.678-.215.678-.477 0-.237-.01-1.017-.014-1.845-2.757.6-3.338-1.169-3.338-1.169a2.627 2.627 0 0 0-1.1-1.451c-.9-.615.07-.6.07-.6a2.084 2.084 0 0 1 1.518 1.021 2.11 2.11 0 0 0 2.884.823c.044-.503.268-.973.63-1.325-2.2-.25-4.516-1.1-4.516-4.9A3.832 3.832 0 0 1 4.7 7.068a3.56 3.56 0 0 1 .095-2.623s.832-.266 2.726 1.016a9.409 9.409 0 0 1 4.962 0c1.89-1.282 2.717-1.016 2.717-1.016.366.83.402 1.768.1 2.623a3.827 3.827 0 0 1 1.02 2.659c0 3.807-2.319 4.644-4.525 4.889a2.366 2.366 0 0 1 .673 1.834c0 1.326-.012 2.394-.012 2.72 0 .263.18.572.681.475A9.911 9.911 0 0 0 10 .333Z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
