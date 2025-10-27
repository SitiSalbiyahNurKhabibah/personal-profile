import React from "react";
import profile from '../assets/images/profile.jpg'
import { FaInstagram, FaGithub, FaDribbble, FaLinkedinIn } from "react-icons/fa";

const ProfileCard = () => {
  return (
    <section className="w-full bg-gray-100 flex justify-center bg-gradient-to-r from-purple-200 to-pink-200">
      <div className="w-full max-w-[1440px] h-auto md:h-[699px] flex flex-col md:flex-row items-center justify-between px-6 md:px-16 pt-12 pb-20 md:pb-32 font-poppins text-center md:text-left gap-10 mx-auto">

        {/* Left Section */}
        <div className="flex flex-col gap-6 items-center md:items-start">
          <p className="text-[14px] font-bold text-purple-600">Hello, I’m</p>

          <h1 className="text-[32px] md:text-[48px] font-extrabold leading-tight text-gray-900">
            Creative Designer <br className="hidden md:block" /> & Frontend Developer
          </h1>

          <p className="text-[16px] md:text-[18px] font-normal text-gray-600 max-w-md">
            Passionate in creating beautiful and functional digital experiences. I love blending creativity with technology to make impactful solutions for users and brands.
          </p>

          <div className="flex gap-[12px] md:gap-[16px]">
            <button className="w-[140px] md:w-[151.58px] h-[45px] md:h-[50px] bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-lg font-semibold shadow-md">
              See My Work
            </button>

            <button className="w-[140px] md:w-[151.58px] h-[45px] md:h-[50px] border border-purple-500 text-purple-600 rounded-lg font-semibold shadow-sm">
              Contact Me
            </button>
          </div>

          <div className="flex gap-[16px] mt-4">
            <FaInstagram className="text-[24px] cursor-pointer text-pink-500" />
            <FaGithub className="text-[24px] cursor-pointer text-gray-900" />
            <FaDribbble className="text-[24px] cursor-pointer text-purple-500" />
            <FaLinkedinIn className="text-[24px] cursor-pointer text-blue-700" />
          </div>
        </div>

        {/* Profile Image */}
        <div className="flex items-center justify-center xl:mr-[200px]">
          <img
            src={profile}
            alt="Me"
            className="w-[220px] h-[220px] md:w-[256px] md:h-[256px] rounded-full object-cover shadow-xl"
          />
        </div>

      </div>
    </section>

  );
};

export default ProfileCard;
