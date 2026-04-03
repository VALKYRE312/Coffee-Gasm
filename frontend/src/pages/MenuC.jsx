import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function MenuC() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#faf3e0] text-[#4b2e05] min-h-screen flex flex-col items-center pt-[120px] py-10 px-4">
      {/* Menu Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-[#fffaf3] shadow-lg rounded-2xl max-w-3xl w-full p-8 border border-[#d9c8a9]"
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-[#6b3e15]">
            Crumbing Menu
          </h1>
          <div className="text-right">
            <p className="uppercase font-semibold text-[#a66a2a]">Brew & Crumb</p>
          </div>
        </div>

        {/* Fancy Something Extra */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-xl font-semibold border-b border-[#a66a2a] mb-3">
            Fancy Something Extra
          </h2>
          <div className="grid grid-cols-2 gap-y-2 text-sm">
            {[
              ["Bacon", "$3.00"],
              ["Mushroom", "$2.00"],
              ["Fried Egg", "$2.00"],
              ["Extra Avo", "$2.00"],
              ["Feta Cheese", "$2.00"],
              ["GF Bread", "$2.00"],
            ].map(([name, price]) => (
              <React.Fragment key={name}>
                <p>{name}</p>
                <p className="text-right">{price}</p>
              </React.Fragment>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Back Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        onClick={() => navigate("/menu")}
        className="mt-10 flex items-center gap-2 bg-[#6b3e15] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#a66a2a] transition"
      >
        <ArrowLeft className="w-5 h-5" /> Back to Main Menu
      </motion.button>
    </div>
  );
}
