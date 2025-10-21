import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export const Navbar = () => {
    const [open, setOpen] = useState(false);

    const links = [
        { to: "/", label: "Home" },
        { to: "/show-books", label: "Show Books" },
        { to: "/add-book", label: "Add Book" },
    ];

    return (
        <motion.nav
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-gray-900/80 border-b border-gray-800 shadow-md"
        >
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                {/* Logo Section */}
<h1 className="flex items-center gap-0 text-2xl font-extrabold text-white tracking-wide">
  📚 Book
  <button className="text-teal-400 gap-1 ">Store</button>
</h1>


                {/* Desktop Menu */}
                <div className="flex items-center justify-center gap-8">
                    {links.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            className={({ isActive }) =>
                                `relative text-black hover:text-red-700 font-bold transition duration-300
     after:content-[''] after:absolute after:w-0 after:h-[2px]
     after:left-0 after:-bottom-1 after:bg-red-600 after:transition-all
     after:duration-300 hover:after:w-full
     ${isActive ? "text-red-700 after:w-full" : ""}`
                            }
                        >
                           {link.label}

                        </NavLink>


                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden text-gray-300 hover:text-white transition"
                >
                    {open ? <X size={26} /> : <Menu size={26} />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {open && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden bg-gray-900/90 backdrop-blur-lg border-t border-gray-800"
                >
                    <div className="flex flex-col items-center space-y-4 py-4">
                        {links.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                onClick={() => setOpen(false)}
                                className={({ isActive }) =>
                                    `text-gray-300 hover:text-white transition duration-300 
                  ${isActive ? "text-teal-400 font-semibold" : ""}`
                                }
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </div>
                </motion.div>
            )}
        </motion.nav>
    );
};
