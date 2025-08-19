import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="px-6 mt-12">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center mb-16">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-4">
          Welcome to TECH Blogs
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl">
          Dive into a world of technology insights, tutorials, and updates
          curated for developers, learners, and tech enthusiasts.
        </p>
        <div className="flex gap-6">
          <Link
            to="/blogs"
            className="cursor-pointer border-[3px] border-gray-600 shadow-lg px-6 py-3 rounded-lg text-xl text-gray-700 hover:scale-105 transition-all"
          >
            Explore Blogs
          </Link>
          <Link
            to="/about"
            className="cursor-pointer border-[3px] border-gray-600 shadow-lg px-6 py-3 rounded-lg text-xl text-gray-700 hover:scale-105 transition-all"
          >
            About Us
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
          Why Choose TECH Blogs?
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div className="border-[3px] border-gray-300 rounded-xl shadow-md p-6 hover:scale-105 transition-all">
            <h3 className="text-2xl font-semibold mb-3 text-gray-800">
              Curated Tech Blogs
            </h3>
            <p className="text-gray-600">
              Hand-picked blogs on latest technologies, frameworks, and
              innovations.
            </p>
          </div>
          <div className="border-[3px] border-gray-300 rounded-xl shadow-md p-6 hover:scale-105 transition-all">
            <h3 className="text-2xl font-semibold mb-3 text-gray-800">
              Easy Navigation
            </h3>
            <p className="text-gray-600">
              A clean and simple interface to quickly find and explore blogs.
            </p>
          </div>
          <div className="border-[3px] border-gray-300 rounded-xl shadow-md p-6 hover:scale-105 transition-all">
            <h3 className="text-2xl font-semibold mb-3 text-gray-800">
              Developer Friendly
            </h3>
            <p className="text-gray-600">
              Focused on coding tutorials, best practices, and hands-on guides.
            </p>
          </div>
          <div className="border-[3px] border-gray-300 rounded-xl shadow-md p-6 hover:scale-105 transition-all">
            <h3 className="text-2xl font-semibold mb-3 text-gray-800">
              Community Driven
            </h3>
            <p className="text-gray-600">
              Share your own blogs, connect with others, and grow together.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      {/* <section className="text-center mb-20">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Want to Share Your Knowledge?
        </h2>
        <p className="text-gray-600 mb-6">
          Join our growing community of tech bloggers and contribute your own
          articles.
        </p>
        <Link
          to="/signup"
          className="cursor-pointer border-[3px] border-gray-600 shadow-lg px-6 py-3 rounded-lg text-xl text-gray-700 hover:scale-105 transition-all"
        >
          Get Started
        </Link>
      </section> */}
    </div>
  );
};

export default Home;
