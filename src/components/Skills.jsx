import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaHtml5, FaCss3Alt, FaJs, FaNodeJs, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss, SiMongodb, SiFirebase, SiGithub, SiExpress, SiFigma } from "react-icons/si";
import { TbBrandVisualStudio } from "react-icons/tb";

const Skills = () => {
  const frontend = [
    { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
    { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
    { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
    { name: "React", icon: <FaReact className="text-cyan-400" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400" /> },
  ];

  const backend = [
    { name: "Node.js", icon: <FaNodeJs className="text-green-600" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
    { name: "Firebase", icon: <SiFirebase className="text-yellow-500" /> },
    { name: "Express.js", icon: <SiExpress className="text-gray-600" /> },
    { name: "REST API", icon: <FaJs className="text-yellow-400" /> },
  ];

  const tools = [
    { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
    { name: "GitHub", icon: <SiGithub className="text-gray-700" /> },
    { name: "VS Code", icon: <TbBrandVisualStudio className="text-blue-600" /> },
    { name: "Figma", icon: <SiFigma className="text-pink-500" /> },
  ];

  const renderSkills = (title, skills, delay = 0) => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      className="bg-white p-5 sm:p-6 md:p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300"
    >
      <h3 className="text-xl sm:text-2xl md:text-2xl font-semibold mb-4 text-purple-500">{title}</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {skills.map((skill) => (
          <motion.div
            key={skill.name}
            whileHover={{ scale: 1.1 }}
            className="flex flex-col items-center justify-center p-2 sm:p-3 md:p-4 rounded-lg hover:bg-purple-50 transition-colors duration-300"
          >
            <div className="text-3xl sm:text-4xl md:text-4xl mb-1 sm:mb-2">{skill.icon}</div>
            <p className="text-xs sm:text-sm md:text-base font-medium">{skill.name}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 px-4 sm:px-6 md:px-20 bg-gray-50 rounded-2xl"
    >
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-2xl sm:text-3xl md:text-4xl font-bold mb-10 sm:mb-12 text-gray-900"
        >
          My <span className="text-purple-500">Skills</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {renderSkills("Frontend", frontend, 0)}
          {renderSkills("Backend", backend, 0.3)}
          {renderSkills("Tools & Others", tools, 0.6)}
        </div>
      </div>
    </section>
  );
};

export default Skills;
