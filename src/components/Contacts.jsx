import React, { useState } from "react";
import { FaEnvelope, FaPhone, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(""); // for showing submission status
  const [statusType, setStatusType] = useState("success"); // success or error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // EmailJS send
    emailjs
      .send(
        "service_3vyubyo",      // <-- Replace with your Service ID
        "template_fboda1k",      // <-- Replace with your Template ID
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        "Wii3EBZPF_AfhhhAz"     // <-- Replace with your Public Key
      )
      .then(
        (result) => {
          console.log("Email sent:", result.text);
          setStatus("Message sent successfully! ✅");
          setStatusType("success");
          setFormData({ name: "", email: "", message: "" });
        },
        (error) => {
          console.error("Email send error:", error.text);
          setStatus("Failed to send message. ❌");
          setStatusType("error");
        }
      );
  };

  return (
    <section className="py-20 px-4 sm:px-6 md:px-20 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-gray-900"
        >
          Get in <span className="text-purple-500">Touch</span>
        </motion.h2>

        {/* Status Message */}
        {status && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`mb-6 text-lg font-semibold ${
              statusType === "success" ? "text-green-600" : "text-red-500"
            }`}
          >
            {status}
          </motion.p>
        )}

        <div className="flex flex-col md:flex-row gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/3 space-y-6 bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
          >
            <h3 className="text-2xl font-semibold mb-4 text-purple-500">
              Contact Info
            </h3>
            <div className="flex items-center gap-3 hover:text-purple-500 transition-colors cursor-pointer">
              <FaEnvelope className="text-xl text-yellow-500" />
              <span>ishtiaqueht@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 hover:text-purple-500 transition-colors cursor-pointer">
              <FaPhone className="text-xl text-blue-500" />
              <span>+880 1787 127080</span>
            </div>
            <div className="flex items-center gap-3 hover:text-green-500 transition-colors cursor-pointer">
              <FaWhatsapp className="text-xl text-green-500" />
              <span>+880 1787 127080</span>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-2/3"
          >
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5 bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <motion.input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                whileFocus={{ scale: 1.02, borderColor: "#7C3AED" }}
                className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <motion.input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                whileFocus={{ scale: 1.02, borderColor: "#7C3AED" }}
                className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <motion.textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                whileFocus={{ scale: 1.02, borderColor: "#7C3AED" }}
                className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors font-semibold"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
