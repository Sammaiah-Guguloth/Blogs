import React from "react";
import { useParams } from "react-router-dom";
import blogsData from "../data/blogs.json";

const BlogPage = () => {
  const { blogId } = useParams();

  // Convert id to number to match blogs.json structure
  const blog = blogsData.find((b) => b.id === parseInt(blogId));

  if (!blog) {
    return (
      <h2 className="text-center text-red-500 text-xl mt-10">Blog not found</h2>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
      <img
        src={blog.thumbnail}
        alt={blog.title}
        className="w-full rounded-lg shadow-md mb-6"
      />
      <p className="text-gray-700 mb-6">{blog.content}</p>

      <div className="flex gap-2 flex-wrap">
        {blog.tags.map((tag, idx) => (
          <span
            key={idx}
            className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
