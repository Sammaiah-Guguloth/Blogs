import React from "react";

const AboutPage = () => {
  return (
    <div className="px-6 mt-12">
      {/* About Header */}
      <div className="flex flex-col items-center justify-center text-center mb-16">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-4">
          About TECH Blogs
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl">
          TECH Blogs is your go-to platform for curated articles, coding
          tutorials, and insights into the latest in technology. Our goal is to
          make learning easier, fun, and accessible for developers, learners,
          and tech enthusiasts across the globe.
        </p>
      </div>

      {/* Mission & Vision Section */}
      <section className="grid md:grid-cols-2 gap-10 mb-20">
        <div className="border-[3px] border-gray-300 rounded-xl shadow-md p-8 hover:scale-105 transition-all">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Our Mission</h2>
          <p className="text-gray-600">
            To empower developers and tech lovers by providing high-quality,
            easy-to-follow blogs and resources that simplify complex concepts
            and inspire innovation.
          </p>
        </div>

        <div className="border-[3px] border-gray-300 rounded-xl shadow-md p-8 hover:scale-105 transition-all">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Our Vision</h2>
          <p className="text-gray-600">
            To build a vibrant, community-driven space where knowledge is shared
            freely, curiosity is encouraged, and the future of technology is
            shaped together.
          </p>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
          What We Offer
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
          <div className="border-[3px] border-gray-300 rounded-xl shadow-md p-6 hover:scale-105 transition-all">
            <h3 className="text-2xl font-semibold mb-3 text-gray-800">
              Tech Tutorials
            </h3>
            <p className="text-gray-600">
              Hands-on guides and practical examples on frameworks, libraries,
              and tools.
            </p>
          </div>
          <div className="border-[3px] border-gray-300 rounded-xl shadow-md p-6 hover:scale-105 transition-all">
            <h3 className="text-2xl font-semibold mb-3 text-gray-800">
              Latest Trends
            </h3>
            <p className="text-gray-600">
              Stay updated with what’s happening in the world of software and
              technology.
            </p>
          </div>
          <div className="border-[3px] border-gray-300 rounded-xl shadow-md p-6 hover:scale-105 transition-all">
            <h3 className="text-2xl font-semibold mb-3 text-gray-800">
              Community Insights
            </h3>
            <p className="text-gray-600">
              Articles written by developers for developers, fostering growth
              and collaboration.
            </p>
          </div>
        </div>
      </section>

      {/* Closing Note */}
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">
          Join Our Journey
        </h2>
        <p className="text-gray-600">
          Whether you’re just starting out or are already an experienced
          developer, TECH Blogs is here to help you explore, learn, and share.
          Together, let’s shape the future of technology!
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
