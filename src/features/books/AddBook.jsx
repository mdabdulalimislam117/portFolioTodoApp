import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addBook } from "./BookSlice";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";

export const AddBook = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const book = { id: uuidv4(), title, author };
    dispatch(addBook(book));
    navigate("/show-books");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-700 w-full   from-teal-400 via-cyan-200 to-green-100 p-6">
      <div className="backdrop-blur-xl bg-white/70 shadow-2xl rounded-3xl p-10 w-full max-w-lg border border-white/50 transition-all hover:shadow-teal-300/50">
        <h2 className="text-4xl font-extrabold text-center text-teal-700 mb-10 tracking-wide">
          📚 Add a New Book
        </h2>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Title */}
          <div className="relative">
            <input
              type="text"
              id="title"
              name="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder=" "
              required
              className="peer w-full border-b-2 border-gray-300 bg-transparent py-3 px-1 text-gray-800 focus:border-teal-600 focus:outline-none transition-all"
            />
            <label
              htmlFor="title"
              className="absolute left-1 top-3 text-black text-2xl transition-all 
                         peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base
                         peer-focus:-top-3 peer-focus:text-sm peer-focus:text-teal-700 bg-white/70 px-1 rounded-md"
            >
              Book Title
            </label>
          </div>

          {/* Author */}
          <div className="relative">
            <input
              type="text"
              id="author"
              name="author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder=" "
              required
              className="peer w-full border-b-2 border-gray-300 bg-transparent py-3 px-1 text-gray-800 focus:border-teal-600 focus:outline-none transition-all"
            />
            <label
              htmlFor="author"
              className="absolute left-1 top-3 text-gray-500 text-base transition-all 
                         peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base
                         peer-focus:-top-3 peer-focus:text-sm peer-focus:text-teal-700 bg-white/70 px-1 rounded-md"
            >
              Author Name
            </label>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-3 rounded-xl font-semibold
                         hover:from-teal-700 hover:to-cyan-700 transform hover:scale-[1.02] transition-all duration-300 shadow-md"
            >
              ➕ Add Book
            </button>
            <button
              type="button"
              onClick={() => navigate("/show-books")}
              className="flex-1 border-2 border-teal-600 text-teal-700 py-3 rounded-xl font-semibold
                         hover:bg-teal-50 hover:shadow-md transform hover:scale-[1.02] transition-all duration-300"
            >
              🔙 Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
