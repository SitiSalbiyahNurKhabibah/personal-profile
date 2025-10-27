import React, { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="w-full flex flex-col justify-center bg-white shadow-sm">
            <div className="w-full max-w-[1440px] h-full flex items-center justify-between px-16 py-6 font-poppins mx-auto">

                {/* Logo Title */}
                <h1 className="text-[20px] font-bold text-gray-900 cursor-pointer">
                    My Profile
                </h1>

                {/* Menu List (Desktop) */}
                <ul className="hidden md:flex gap-8 text-[16px] font-semibold text-gray-700">
                    <li><a href="#about" className="cursor-pointer hover:text-purple-600">About</a></li>
                    <li><a href="#skills" className="cursor-pointer hover:text-purple-600">Skills</a></li>
                    <li><a href="#portfolio" className="cursor-pointer hover:text-purple-600">Portfolio</a></li>
                    <li><a href="#contact" className="cursor-pointer hover:text-purple-600">Contact</a></li>
                </ul>

                {/* Button kanan (Desktop Only) */}
                <button className="hidden md:flex w-[116.33px] h-[40px] bg-gradient-to-r from-indigo-500 to-pink-500 text-white text-[16px] font-semibold rounded-lg shadow-md hover:scale-[1.03] transition items-center justify-center gap-2">
                    <FaPaperPlane className="text-[14px]" />
                    Hire Me
                </button>

                {/* Mobile hamburger menu */}
                <button
                    className="md:hidden text-gray-700 focus:outline-none"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>

            {/* Mobile Dropdown di BAWAH navbar */}
            {isOpen && (
                <ul className="md:hidden flex flex-col gap-4 bg-white w-full py-4 px-16 text-[16px] font-semibold text-gray-700 shadow-sm">
                    <li><a onClick={() => setIsOpen(false)} href="#about" className="hover:text-purple-600">About</a></li>
                    <li><a onClick={() => setIsOpen(false)} href="#skills" className="hover:text-purple-600">Skills</a></li>
                    <li><a onClick={() => setIsOpen(false)} href="#portfolio" className="hover:text-purple-600">Portfolio</a></li>
                    <li><a onClick={() => setIsOpen(false)} href="#contact" className="hover:text-purple-600">Contact</a></li>
                </ul>
            )}
        </nav>
    );
};

export default Navbar;
