import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Menu() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#faf3e0] min-h-screen text-[#4b2e05] flex flex-col items-center pt-[120px] py-12 px-4">
      {/* Heading */}
      <h1 className="text-5xl font-extrabold mb-10 text-[#6b3e15] text-center">
        Our Menu Collection
      </h1>

      {/* Brewing Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl w-full mb-12 bg-[#fffaf3] rounded-2xl shadow-lg border border-[#d9c8a9] p-8"
      >
        <h2 className="text-2xl font-semibold mb-6 text-[#a66a2a]">
          Brewing Menu
        </h2>

        <div className="grid grid-cols-3 gap-4">
          <img
            src="src/assets/images/mocha.jpg"
            alt="mocha"
            className="rounded-xl object-cover w-full h-52"
          />
          <img
            src="src/assets/images/latte.jpg"
            alt="latte"
            className="rounded-xl object-cover w-full h-52"
          />
          <img
            src="src/assets/images/espresso.jpg"
            alt="espresso"
            className="rounded-xl object-cover w-full h-52"
          />
        </div>

        <div className="flex justify-end mt-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate("/brew")}
            className="flex items-center gap-2 text-[#6b3e15] font-semibold hover:text-[#a66a2a] transition"
          >
            Explore More <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>
      </motion.div>

      {/* Crumbing Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="max-w-5xl w-full bg-[#fffaf3] rounded-2xl shadow-lg border border-[#d9c8a9] p-8"
      >
        <h2 className="text-2xl font-semibold mb-6 text-[#a66a2a]">
           Crumbing Menu
        </h2>

        <div className="grid grid-cols-3 gap-4">
          <img
            src="src/assets/images/bagel.jpg"
            alt="bagel"
            className="rounded-xl object-cover w-full h-52"
          />
          <img
            src="src/assets/images/croissant.jpg"
            alt="croissant"
            className="rounded-xl object-cover w-full h-52"
          />
          <img
            src="src/assets/images/avocado_toast.jpg"
            alt="avocado toast"
            className="rounded-xl object-cover w-full h-52"
          />
        </div>

        <div className="flex justify-end mt-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate("/crumb")}
            className="flex items-center gap-2 text-[#6b3e15] font-semibold hover:text-[#a66a2a] transition"
          >
            Explore More <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}