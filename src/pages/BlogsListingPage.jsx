import React from "react";
import { Link } from "react-router-dom";
import blogs from "../data/blogs.json";

const BlogsListingPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-10 text-center">
        All Blogs
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="border-[3px] border-gray-300 rounded-xl shadow-md overflow-hidden flex flex-col"
          >
            {/* Thumbnail */}
            <img
              src={blog.thumbnail}
              alt={blog.title}
              className="w-full h-48 object-cover"
            />

            {/* Content */}
            <div className="p-5 flex flex-col flex-grow">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                {blog.title}
              </h2>
              <p className="text-gray-600 mb-4 flex-grow">{blog.description}</p>
              <Link
                to={`/blogs/${blog.id}`}
                className="mt-auto inline-block text-center border-[3px] border-gray-600 px-4 py-2 rounded-lg text-gray-700 hover:scale-105 transition-all"
              >
                Read More
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogsListingPage;
