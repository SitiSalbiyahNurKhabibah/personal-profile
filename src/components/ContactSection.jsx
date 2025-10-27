import React from "react";
import { FaInstagram, FaGithub, FaDribbble, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail, HiPhone } from "react-icons/hi";

const ContactSection = () => {
  return (
    <section id="contact" className="w-full bg-purple-100 py-20 flex justify-center">
      <div className="
      w-full max-w-[1440px]
      grid grid-cols-1 md:grid-cols-2 gap-14
      px-6 md:px-12 xl:px-[208px]
      items-start
    "
      >

        {/* Left Content */}
        <div>
          <h2 className="text-[30px] font-bold text-gray-900 mb-4">
            Contact Me
          </h2>

          <p className="text-[18px] text-gray-700 max-w-sm mb-6 leading-relaxed">
            Interested working together? Let’s talk about your project and make something amazing!
          </p>

          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-3 text-purple-700 text-[14px] font-medium">
              <HiOutlineMail className="text-xl" />
              salbiyah@email.com
            </p>
            <p className="flex items-center gap-3 text-purple-700 text-[14px] font-medium">
              <HiPhone className="text-xl" />
              +62 812-3060-2517
            </p>
          </div>

          {/* Social icons */}
          <div className="flex gap-3 mt-6 text-2xl">
            <FaInstagram className="text-pink-500 cursor-pointer" />
            <FaGithub className="text-gray-800 cursor-pointer" />
            <FaDribbble className="text-purple-600 cursor-pointer" />
            <FaLinkedinIn className="text-blue-700 cursor-pointer" />
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md mx-auto lg:mx-0">
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700">Name</label>
              <input
                type="text"
                className="w-full mt-1 px-3 py-2 rounded-md border border-gray-200 
            text-sm outline-none focus:ring-2 focus:ring-purple-300"
                placeholder="Your Name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700">Email</label>
              <input
                type="email"
                className="w-full mt-1 px-3 py-2 rounded-md border border-gray-200 
            text-sm outline-none focus:ring-2 focus:ring-purple-300"
                placeholder="you@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700">Message</label>
              <textarea
                rows="4"
                className="w-full mt-1 px-3 py-2 rounded-md border border-gray-200 
            text-sm outline-none focus:ring-2 focus:ring-purple-300"
                placeholder="Type your message..."
              />
            </div>

            <button className="w-full py-3 text-sm font-semibold rounded-full text-white
        bg-gradient-to-r from-purple-500 to-pink-500 shadow-md hover:shadow-lg transition-all">
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>


  );
};

export default ContactSection;
