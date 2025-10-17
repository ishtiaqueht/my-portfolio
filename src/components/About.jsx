import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-20 px-6 md:px-20 bg-gray-50 rounded-2xl">
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900"
        >
          About <span className="text-purple-500">Me</span>
        </motion.h2>

        <div className="flex flex-col md:flex-row items-center gap-24">
          {/* Left side - image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="md:w-1/3 flex justify-center"
          >
            <img
              src="/linkedin me.jpeg"
              alt="About"
              className="w-60 h-60 md:w-72 md:h-72 rounded-2xl object-cover border-4 border-purple-500 shadow-lg hover:scale-105 transition-transform duration-300"
            />
          </motion.div>

          {/* Right side - content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="md:w-2/3 space-y-6 text-gray-700"
          >
            <p className="text-lg leading-relaxed">
              Hi! I’m{" "}
              <span className="font-semibold text-purple-500">
                Ishtiaque Hossain
              </span>
              , a passionate <span className="font-semibold">full-stack developer</span> from Dhaka, Bangladesh. My
              journey in tech started with curiosity about how digital worlds
              are built, and it has evolved into a love for creating impactful
              solutions.
            </p>

            <p className="text-lg leading-relaxed">
              I enjoy turning ideas into real projects using modern tools like{" "}
              <span className="font-semibold text-purple-500">React</span> and{" "}
              <span className="font-semibold text-purple-500">
                Tailwind CSS
              </span>
              . I’m always learning new things to improve my skills and keep up
              with the latest trends in web development.
            </p>

            <p className="text-lg leading-relaxed">
              Apart from coding, I love{" "}
              <span className="font-semibold">fitness</span>,{" "}
              <span className="font-semibold">gaming</span>, and spending time
              with my friends. I believe a balanced life helps me stay creative
              and focused.
            </p>

            {/* Optional quote or motto */}
            <motion.blockquote
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="border-l-4 border-purple-500 pl-4 italic text-gray-600"
            >
              “Code is like art — it’s not just about logic, it’s about
              creativity.”
            </motion.blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
