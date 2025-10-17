import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";
import { FaExclamationTriangle } from "react-icons/fa";

const ErrorPage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100 px-4">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 120 }}
        className="flex flex-col items-center text-center"
      >
        <FaExclamationTriangle className="text-6xl text-red-600 mb-4" />
        <h1 className="text-6xl sm:text-7xl font-extrabold mb-4">404</h1>
        <p className="text-xl sm:text-2xl mb-6">Oops! Page not found.</p>
        <Link
          to="/"
          className="px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors font-semibold"
        >
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
};

export default ErrorPage;
