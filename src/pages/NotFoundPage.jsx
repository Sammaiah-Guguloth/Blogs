import React from "react";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center my-24  bg-gray-50 px-4">
      <h1 className="text-6xl font-bold text-red-500 mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
      <p className="text-gray-600 mb-6 text-center max-w-md">
        Oops! The page you are looking for doesn’t exist or has been moved.
      </p>
      <Link
        to="/blogs"
        className="cursor-pointer border-[3px] border-gray-600 shadow-lg px-4 py-2 rounded-lg text-xl text-gray-700 hover:scale-105 transition-all"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
