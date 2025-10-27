import React from "react";
import { FaPaintBrush, FaCode, FaBullhorn, FaBolt } from "react-icons/fa";

const SkillsSection = () => {
  const skills = [
    {
      icon: <FaPaintBrush className="text-pink-500 text-3xl" />,
      title: "UI/UX Design",
      desc: "Figma, Adobe XD, Sketch",
      bg: "bg-pink-100"
    },
    {
      icon: <FaCode className="text-indigo-500 text-3xl" />,
      title: "Frontend Dev",
      desc: "React, Vue, Tailwind",
      bg: "bg-indigo-100"
    },
    {
      icon: <FaBullhorn className="text-yellow-500 text-3xl" />,
      title: "Branding",
      desc: "Logo, Identity, Print",
      bg: "bg-yellow-100"
    },
    {
      icon: <FaBolt className="text-purple-500 text-3xl" />,
      title: "Motion Graphic",
      desc: "After Effects, Lottie",
      bg: "bg-purple-100"
    },
  ];

  return (
    <section  id="skills" className="w-full bg-white py-28 px-6 text-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-12">My Skills</h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skills.map((skill, index) => (
          <div
            key={index}
            className={`${skill.bg} rounded-xl py-10 px-6 shadow-md flex flex-col items-center justify-center transition hover:scale-105`}
          >
            {skill.icon}
            <h3 className="text-lg font-semibold mt-4 text-gray-800">
              {skill.title}
            </h3>
            <p className="text-sm text-gray-600 mt-1">{skill.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
