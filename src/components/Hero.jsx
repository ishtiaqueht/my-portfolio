import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaFacebook, FaTwitter } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";

const Hero = () => {
  const socialLinks = [
    {
      icon: <FaGithub />,
      url: "https://github.com/ishtiaqueht",
      color: "bg-gray-800 text-white",
    },
    {
      icon: <FaLinkedin />,
      url: "https://www.linkedin.com/in/ishtiaqueht/",
      color: "bg-blue-700 text-white",
    },
    {
      icon: <FaFacebook />,
      url: "https://www.facebook.com/ishtiaque.hossaintanbin.1",
      color: "bg-blue-600 text-white",
    },
  ];

  return (
    <section
      id="hero"
      className="flex flex-col-reverse md:flex-row items-center justify-between py-16 px-6 md:px-20 bg-gradient-to-b from-gray-100 to-white rounded-2xl"
    >
      {/* Left side: Text content */}
      <div className="md:w-1/2 text-center md:text-left space-y-6">
        <motion.div
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-green-100 text-green-800 font-medium px-3 py-1 rounded-full text-sm"
        >
          <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
          Available for Projects
        </motion.div>
        
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-gray-900"
        >
          I’m <span className="text-purple-500">Ishtiaque Hossain</span>
        </motion.h1>

        <motion.h2
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-2xl md:text-3xl text-gray-700 font-semibold"
        >
          <Typewriter
            words={["Frontend Developer", "MERN Stack Developer"]}
            loop={0} // 0 = infinite loop
            cursor
            cursorStyle="|"
            typeSpeed={80} // typing speed
            deleteSpeed={50} // deleting speed
            delaySpeed={1500} // delay between words
          />
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-gray-700 leading-relaxed"
        >
          Experienced Full Stack MERN developer skilled in Tailwind, JavaScript,
          ES6, React.js, React Router, Next.js, Node.js, Express.js, and
          MongoDB. With a blend of creativity and technical expertise, I bring
          websites to life by transforming ideas into responsive and dynamic web
          applications.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="flex flex-col  items-center md:items-start gap-4 mt-4"
        >
          <a
            href="/resume.pdf"
            download
            className="px-6 py-3 bg-purple-500 text-white font-semibold rounded-lg shadow-md hover:bg-purple-600 transition-colors"
          >
            Download Resume
          </a>

          {/* Social Links */}
          <div className="flex  justify-center md:justify-start space-x-4 mt-4">
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                className={`w-10 h-10 flex items-center justify-center rounded-full ${link.color} shadow-lg transition-all duration-300`}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right side: Profile photo */}
      <motion.div
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="md:w-1/2 mt-10 my-10 md:mt-0 flex justify-center"
      >
        <motion.img
          src="/linkedin me.jpeg"
          alt="Profile"
          className="w-60 h-60 md:w-80 md:h-80 rounded-full object-cover border-4 border-purple-500 shadow-xl"
          whileHover={{ scale: 1.05, rotate: 3 }}
          transition={{ type: "spring", stiffness: 300 }}
        />
      </motion.div>
    </section>
  );
};

export default Hero;
