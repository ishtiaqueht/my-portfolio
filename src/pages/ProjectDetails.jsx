import React from "react";
import { useParams, Link } from "react-router";
import { motion } from "framer-motion";
import projects from "../data/projects";

// ExternalLink Component for opening links without <a>
const ExternalLink = ({ url, children }) => {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      onClick={() => window.open(url, "_blank")}
      className="cursor-pointer px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg shadow-md hover:shadow-xl transition-all inline-block mb-3"
    >
      {children}
    </motion.span>
  );
};

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold text-gray-900">Project not found!</h2>
        <Link
          to="/"
          className="mt-4 inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="py-16 px-4 sm:px-6 md:px-20 bg-gray-50 rounded-2xl max-w-4xl mx-auto"
    >
      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-center text-gray-900"
      >
        {project.name}
      </motion.h2>

      <motion.img
        src={project.image}
        alt={project.name}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full h-64 sm:h-80 md:h-96 object-cover rounded-xl mb-6 shadow-lg"
      />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-lg text-gray-700 mb-6 leading-relaxed"
      >
        {project.description}
      </motion.p>

      <div className="mb-6">
        <h3 className="text-2xl font-semibold mb-3 text-gray-900">Technology Stack</h3>
        <div className="flex flex-wrap gap-3">
          {project.stack.map((tech, index) => (
            <motion.span
              key={index}
              whileHover={{ scale: 1.1 }}
              className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full font-medium text-sm"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-4">
        <ExternalLink url={project.liveLink}>Live Project</ExternalLink>
        <ExternalLink url={project.github}>GitHub (Client)</ExternalLink>
      </div>

      <div className="mb-6">
        <h3 className="text-2xl font-semibold mb-2 text-gray-900">Challenges</h3>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-700 leading-relaxed"
        >
          {project.challenges}
        </motion.p>
      </div>

      <div className="mb-6">
        <h3 className="text-2xl font-semibold mb-2 text-gray-900">Future Improvements</h3>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-gray-700 leading-relaxed"
        >
          {project.futurePlans}
        </motion.p>
      </div>

      <div className="text-center mt-8">
        <Link
          to="/"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </motion.section>
  );
};

export default ProjectDetails;
