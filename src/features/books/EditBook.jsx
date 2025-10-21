import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { UpdateBook } from "./BookSlice";
import { motion } from "framer-motion";

export const EditBook = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [id] = useState(location.state.id);
  const [title, setTitle] = useState(location.state.title);
  const [author, setAuthor] = useState(location.state.author);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(UpdateBook({ id, title, author }));
    navigate("/show-books", { replace: true });
  };

  return (
    <div className="min-h-screen   from-teal-50 via-white to-teal-100 flex items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/30 p-8"
      >
        <h2 className="text-3xl font-extrabold text-center text-teal-700 mb-8 p-2">
          ✏️ Edit Book
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title Field */}
          <div className="flex flex-col">
            <label htmlFor="title" className="mb-2 font-semibold text-gray-700">
              Book Title :
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter book title"
              required
              className="px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
            />
          </div>

          {/* Author Field */}
          <div className="flex flex-col">
            <label htmlFor="author" className="mb-2 font-semibold text-gray-700">
              Author Name : 
            </label>
            <input
              type="text"
              id="author"
              name="author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Enter author name"
              required
              className="px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3  from-teal-500 to-cyan-500 text-white font-bold rounded-xl shadow-lg hover:scale-105 hover:from-teal-600 hover:to-cyan-600 transition-all duration-300 bg-black"
          >
            ✅ Update Book
          </button>
        </form>
      </motion.div>
    </div>
  );
};
