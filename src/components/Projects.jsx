import React from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import projects from "../data/projects";

const Projects = () => {
  return (
    <section
      id="projects"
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
          My <span className="text-purple-500">Projects</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-gradient-to-br from-purple-100 via-purple-50 to-white rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden transform hover:-translate-y-2 hover:scale-105 transition-all duration-500"
            >
              {/* Project Image */}
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-52 sm:h-56 md:h-60 object-cover rounded-t-2xl transform hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Project Content */}
              <div className="p-5 flex flex-col justify-between h-48 sm:h-52 md:h-56">
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 text-gray-900">
                  {project.name}
                </h3>
                <p className="text-gray-700 text-sm sm:text-base line-clamp-3">
                  {project.description}
                </p>
                <Link
                  to={`/projects/${project.id}`}
                  className="mt-4 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors text-center font-medium shadow-md hover:shadow-lg"
                >
                  View Details
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
