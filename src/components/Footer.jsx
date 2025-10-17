import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 py-6 text-center text-sm font-bold text-purple-500 mt-8">
      <p>
        © {new Date().getFullYear()} <span className="font-semibold">Ishtiaque Hossain</span>. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
