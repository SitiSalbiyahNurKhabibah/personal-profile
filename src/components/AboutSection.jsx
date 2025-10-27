import React from "react";
import profile from '../assets/images/profile.jpg'
import { CheckIcon } from "@heroicons/react/24/solid";
import { FaTelegramPlane } from "react-icons/fa";


const AboutSection = () => {
    return (
        <section id="about" className="w-full bg-gray-100 flex items-center justify-center py-20 px-8">
            <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                {/* Profile Image */}
                <div className="flex justify-center">
                    <img
                        src={profile}
                        alt="Profile"
                        className="w-60 h-60 md:w-72 md:h-72 rounded-xl object-cover shadow-xl"
                    />
                </div>

                {/* Content */}
                <div className="max-w-lg text-gray-800">
                    <h2 className="text-3xl font-bold mb-4">About Me</h2>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                        Hi! I’m Salbiyah, a passionate designer and frontend developer based in Jakarta.
                        With a background in visual design and a love for coding, I specialize in
                        building websites and apps that are not only stunning but also
                        user-friendly.
                    </p>

                    {/* Skill tags */}
                    <div className="flex flex-wrap gap-3 mb-8">
                        <div className="flex items-center gap-2 bg-purple-100 px-4 py-2 rounded-xl text-purple-600">
                            <CheckIcon className="w-5 h-5 text-purple-600" />
                            <span>UI/UX Design</span>
                        </div>
                        <div className="flex items-center gap-2 bg-purple-100 px-4 py-2 rounded-xl text-purple-600">
                            <CheckIcon className="w-5 h-5 text-purple-600" />
                            <span>Web Development</span>
                        </div>
                        <div className="flex items-center gap-2 bg-purple-100 px-4 py-2 rounded-xl text-purple-600">
                            <CheckIcon className="w-5 h-5 text-purple-600" />
                            <span>Branding</span>
                        </div>
                        <div className="flex items-center gap-2 bg-purple-100 px-4 py-2 rounded-xl text-purple-600">
                            <CheckIcon className="w-5 h-5 text-purple-600" />
                            <span>Motion Graphics</span>
                        </div>
                    </div>

                    {/* Button */}
                    <button className="flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-medium bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 transition shadow-md">
                        <FaTelegramPlane className="w-5 h-5" />
                        Let’s Connect
                    </button>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
