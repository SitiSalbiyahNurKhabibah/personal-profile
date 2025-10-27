import React from "react";
import dashboard from '../assets/images/dashboard.png'
import mobileApp from '../assets/images/mobile-app.png'
import motionGraphic from '../assets/images/motion-graphic.png'

const PortfolioSection = () => {
  const projects = [
    {
      id: 1,
      image: dashboard,
      title: "Dashboard Web App",
      subtitle: "UI/UX, Frontend",
      badge: "UI Design",
      badgeColor: "text-purple-600"
    },
    {
      id: 2,
      image: mobileApp,
      title: "Mobile App Landing",
      subtitle: "Design, Branding",
      badge: "Mobile App",
      badgeColor: "text-pink-600"
    },
    {
      id: 3,
      image: motionGraphic,
      title: "Motion Graphic",
      subtitle: "Animation, Branding",
      badge: "Motion",
      badgeColor: "text-yellow-600"
    }
  ];

  return (
    <section id="portfolio" className="w-full bg-gray-100 py-[96px] flex flex-col items-center">
      <h2 className="text-[30px] font-bold text-gray-800 mb-12">
        Portfolio
      </h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-[1104px] w-full px-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden h-[328px]"
          >
            <div className="relative w-full h-[200px]">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <span
                className={`absolute top-3 right-3 px-3 py-1 rounded-full bg-white/70 backdrop-blur-sm text-xs font-semibold ${project.badgeColor}`}
              >
                {project.badge}
              </span>
            </div>

            <div className="p-5">
              <h3 className="text-sm font-semibold text-gray-800">
                {project.title}
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                {project.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button className="mt-10 w-[218.58px] h-[48px] rounded-full bg-purple-500 text-white text-sm font-medium shadow-md hover:bg-purple-600 transition-all">
        🔮 More on Dribbble
      </button>
    </section>
  );
};

export default PortfolioSection;
