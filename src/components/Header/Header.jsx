import React from "react";
import { Link, NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="shadow sticky top-0 z-50">
      <nav className="bg-white border-gray-400 px-4 py-2.5">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-7xl">
          <Link to="/" className="flex items-center">
            <img
              src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png"
              alt="Logo"
              className="w-40"
            />
          </Link>
          <div className="flex items-center gap-2 lg:order-2">
            <Link
              to="#"
              className="text-gray-700 hover:bg-gray-50 hover:text-orange-600 font-medium p-2 rounded-lg t"
            >
              Log in
            </Link>
            <Link
              to="#"
              className="text-white bg-orange-600 hover:bg-orange-800 font-medium rounded-lg p-2"
            >
              Get Started
            </Link>
          </div>
          <div className="hidden lg:order-1 m-2 justify-between items-center w-full lg:flex lg:w-auto">
            <ul className="flex flex-row gap-5">
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `block ${isActive ? "text-orange-600" : "text-gray-700"} font-medium p-2`
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="about"
                  className={({ isActive }) =>
                    `block ${isActive ? "text-orange-600" : "text-gray-700"} font-medium p-2`
                  }
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="contact"
                  className={({ isActive }) =>
                    `block ${isActive ? "text-orange-600" : "text-gray-700"} font-medium p-2`
                  }
                >
                  Contact
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="github"
                  className={({ isActive }) =>
                    `block ${isActive ? "text-orange-600" : "text-gray-700"} font-medium p-2`
                  }
                >
                  Github
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
