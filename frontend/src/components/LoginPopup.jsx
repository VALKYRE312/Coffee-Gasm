import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoginPopup({ isOpen, onClose, onLogin }) {
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(formData);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[999]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose} // ✅ close when clicking outside
        >
          {/* Popup Box */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ duration: 0.3 }}
            className="bg-[#fffaf3] w-[90%] max-w-md rounded-2xl shadow-xl p-8 text-center relative"
            onClick={(e) => e.stopPropagation()} // ✅ prevents overlay click
          >
            <button
              onClick={onClose} // ✅ working close button
              className="absolute top-3 right-4 text-gray-500 hover:text-gray-800 text-2xl"
            >
              &times;
            </button>

            <h2 className="text-2xl font-bold text-[#6b3e15] mb-2">Welcome Back!</h2>
            <p className="text-[#8a6a4a] mb-6">Sign in to access your profile.</p>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div>
                <label className="block text-[#6b3e15] font-medium mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-xl border border-[#d9c2a3] focus:ring-2 focus:ring-[#6b3e15]/40 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[#6b3e15] font-medium mb-1">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-xl border border-[#d9c2a3] focus:ring-2 focus:ring-[#6b3e15]/40 focus:outline-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                type="submit"
                className="w-full bg-[#6b3e15] text-white py-3 rounded-full font-semibold text-lg mt-4 shadow-md hover:bg-[#a66a2a] transition"
              >
                Login
              </motion.button>
            </form>

            <p className="text-sm text-[#8a6a4a] mt-4">
              Don’t have an account?{" "}
              <a href="/community" className="text-[#6b3e15] font-medium hover:underline">
                Join Now
              </a>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
