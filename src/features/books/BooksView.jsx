import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteBook } from "./BookSlice";
import { Link, NavLink } from "react-router-dom";

export const BooksView = () => {
    const books = useSelector((state) => state.booksReducer.books);
    const dispatch = useDispatch();

    const handleDelete = (id) => {
        dispatch(deleteBook(id));
    };

    return (
        <div className="min-h-screen  from-teal-50 via-white to-teal-100 py-12 px-6 bg-neutral-700 w-full">
            <div className=" mx-auto bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-gray-200 w-full items-center justify-center ">

                <div className="flex items-center justify-center mb-8">
                    <h2 className="text-4xl font-bold text-teal-700 tracking-wide">
                        📚 List of Books
                    </h2>
                    <Link
                        to="/add-book"
                        className="  from-teal-600 to-cyan-600 text-white px-5 py-2 rounded-lg font-semibold shadow-md hover:from-teal-700 hover:to-cyan-700 transition-all duration-300"
                    >
                        ➕ Add Book
                    </Link>
                </div>

                {/* Table */}

                <div className="overflow-x-auto w-full grid justify-center items-center ">
                    <table className="border-collapse max-w-[600px]">
                        <thead className="bg-black"> 
                            <tr className="  from-teal-500 to-cyan-500 text-white text-left uppercase text-sm">
                                <th className="py-3 px-4 rounded-tl-lg">ID</th>
                                <th className="py-3 px-4">Title</th>
                                <th className="py-3 px-4">Author</th>
                                <th className="py-3 px-4 rounded-tr-lg text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {books && books.length > 0 ? (
                                books.map((book) => {
                                    const { id, title, author } = book;
                                    return (
                                        <tr
                                            key={id}
                                            className="border-b border-gray-200 hover:bg-teal-50 transition"
                                        >
                                            <td className="py-3 px-4 text-gray-600 font-mono">{id.slice(0, 8)}...</td>
                                            <td className="py-3 px-4 text-gray-800 font-semibold">{title}</td>
                                            <td className="py-3 px-4 text-gray-700">{author}</td>
                                            <td className="py-3 px-4 text-center flex justify-center gap-3">
                                                <NavLink
                                                    to="/edit-book"
                                                    state={{ id, title, author }}
                                                    className="bg-yellow-400 text-white px-4 p- rounded-lg font-semibold shadow-sm hover:bg-yellow-500 transition-all"
                                                >
                                                    ✏️ Edit
                                                </NavLink>
                                                <button
                                                    onClick={() => handleDelete(id)}
                                                    className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold shadow-sm hover:bg-red-600 transition-all"
                                                >
                                                    🗑 Delete
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="4" className="text-center py-6 text-gray-500 italic">
                                        No books found 😢
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>



                </div>
            </div>
        </div>
    );
};
