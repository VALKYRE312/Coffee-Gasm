import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function MenuB() {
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
            Brewing Menu
          </h1>
          <div className="text-right">
            <p className="uppercase font-semibold text-[#a66a2a]">Brew & Crumb</p>
          </div>
        </div>

        {/* Coffee Specialties */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-xl font-semibold border-b border-[#a66a2a] mb-3">
            Coffee Specialties
          </h2>
          <div className="grid grid-cols-2 gap-y-2 text-sm">
            {[
              ["Americano", "$4.00"],
              ["Espresso", "$4.00"],
              ["Cappuccino", "$4.00"],
              ["Latte", "$4.00"],
              ["Flat White", "$4.00"],
              ["Cold Brew", "$4.00"],
            ].map(([name, price]) => (
              <React.Fragment key={name}>
                <p>{name}</p>
                <p className="text-right">{price}</p>
              </React.Fragment>
            ))}
          </div>
        </motion.div>

        {/* Not Coffee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-xl font-semibold border-b border-[#a66a2a] mb-3">
            Not Coffee
          </h2>
          <div className="grid grid-cols-2 gap-y-2 text-sm">
            {[
              ["Hot Chocolate", "$4.00"],
              ["Matcha", "$4.00"],
              ["Green Tea", "$4.00"],
              ["Soda (Cola etc.)", "$4.00"],
              ["Ginger Beer", "$4.00"],
              ["Water", "$4.00"],
            ].map(([name, price]) => (
              <React.Fragment key={name}>
                <p>{name}</p>
                <p className="text-right">{price}</p>
              </React.Fragment>
            ))}
          </div>
        </motion.div>

        {/* A Cheeky Bite */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-8"
        >
          <h2 className="text-xl font-semibold border-b border-[#a66a2a] mb-3">
            A Cheeky Bite
          </h2>
          <div className="grid grid-cols-2 gap-y-2 text-sm">
            {[
              ["Avocado Toast", "$12.00"],
              ["Croissant Duo", "$7.50"],
              ["Berry Yogurt", "$7.50"],
              ["Spinach & Feta Muffin", "$5.50"],
              ["Lemon & Poppy Scone", "$5.50"],
              ["Grilled Cheese", "$8.00"],
              ["Fruit Salad Cup", "$6.00"],
              ["Banana Bread Slice", "$5.50"],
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
