import React from "react";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <div className=" w-ful border-b-[3px] border-gray-300 mt-3 mb-2 pb-2 px-4">
      <nav
        className="flex justify-between items-center
      "
      >
        {/* Logo / Title */}
        <h2 className=" text-2xl md:text-3xl font-bold text-gray-800 ">
          <Link to="/">TECH Blogs</Link>
        </h2>

        {/* Nav links */}
        <ul className="flex gap-6 font-medium">
          <li className="hover:scale-105 transition-all hidden sm:block">
            <Link
              to="/"
              className="cursor-pointer border-[3px] border-gray-600 shadow-lg md:px-4 md:py-2 px-2 py-1 rounded-lg text-xl text-gray-700 "
            >
              Home
            </Link>
          </li>
          <li className="hover:scale-105 transition-all">
            <Link
              to="/blogs"
              className="cursor-pointer border-[3px] border-gray-600 shadow-lg md:px-4 md:py-2 px-2 py-1 rounded-lg text-xl text-gray-700 "
            >
              Blogs
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default NavBar;
