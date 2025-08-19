import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t-[3px] border-gray-300 mt-12 py-6 px-6 text-center">
      <div className="max-w-7xl mx-auto">
        {/* Brand / Logo */}
        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          <Link to="/">TECH Blogs</Link>
        </h2>

        {/* Links */}
        <div className="flex justify-center gap-6 mb-4 flex-wrap">
          <Link
            to="/"
            className="text-gray-600 hover:text-gray-800 transition-colors"
          >
            Home
          </Link>
          <Link
            to="/blogs"
            className="text-gray-600 hover:text-gray-800 transition-colors"
          >
            Blogs
          </Link>
          <Link
            to="/about"
            className="text-gray-600 hover:text-gray-800 transition-colors"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="text-gray-600 hover:text-gray-800 transition-colors"
          >
            Contact
          </Link>
        </div>

        {/* Copyright */}
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} TECH Blogs. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
