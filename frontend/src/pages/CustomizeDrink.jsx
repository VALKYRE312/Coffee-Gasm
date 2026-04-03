import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CustomizeDrink() {
  const [step, setStep] = useState(0); // which section (Base, Drizzle, Topping)
  const [base, setBase] = useState(0);
  const [drizzle, setDrizzle] = useState(0);
  const [topping, setTopping] = useState(0);

  // image lists
  const baseImages = ["/customizer/coffee/base1.png", "/customizer/coffee/base2.png"];
  const drizzleImages = ["/customizer/coffee/drizzle1.png", "/customizer/coffee/drizzle2.png"];
  const toppingImages = ["/customizer/coffee/topping1.png", "/customizer/coffee/topping2.png"];

  const steps = ["Base", "Drizzle", "Topping"];

  const nextOption = () => {
    if (step === 0) setBase((prev) => (prev + 1) % baseImages.length);
    else if (step === 1) setDrizzle((prev) => (prev + 1) % drizzleImages.length);
    else setTopping((prev) => (prev + 1) % toppingImages.length);
  };

  const prevOption = () => {
    if (step === 0) setBase((prev) => (prev - 1 + baseImages.length) % baseImages.length);
    else if (step === 1) setDrizzle((prev) => (prev - 1 + drizzleImages.length) % drizzleImages.length);
    else setTopping((prev) => (prev - 1 + toppingImages.length) % toppingImages.length);
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 0));

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-amber-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold text-amber-900 mb-4">Customize Your Latte</h1>
      <p className="text-lg text-amber-700 mb-6">Step {step + 1}: Choose your {steps[step]}</p>

      {/* Drink visualizer */}
      <div className="relative w-64 h-96 mb-8">
        <AnimatePresence mode="wait">
          <motion.img
            key={`base-${base}`}
            src={baseImages[base]}
            alt="base"
            className="absolute inset-0 w-full h-full object-contain"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.img
            key={`drizzle-${drizzle}`}
            src={drizzleImages[drizzle]}
            alt="drizzle"
            className="absolute inset-0 w-full h-full object-contain"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.img
            key={`topping-${topping}`}
            src={toppingImages[topping]}
            alt="topping"
            className="absolute inset-0 w-full h-full object-contain"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
        </AnimatePresence>
      </div>

      {/* Option controls */}
      <div className="flex items-center gap-6 mb-6">
        <button
          onClick={prevOption}
          className="p-3 rounded-full bg-amber-200 hover:bg-amber-300 transition"
        >
          <ChevronLeft className="text-amber-800" />
        </button>
        <span className="text-xl font-semibold text-amber-800">{steps[step]}</span>
        <button
          onClick={nextOption}
          className="p-3 rounded-full bg-amber-200 hover:bg-amber-300 transition"
        >
          <ChevronRight className="text-amber-800" />
        </button>
      </div>

      {/* Step navigation */}
      <div className="flex gap-4">
        <button
          onClick={prevStep}
          disabled={step === 0}
          className="px-4 py-2 rounded-xl bg-amber-200 text-amber-800 hover:bg-amber-300 disabled:opacity-50"
        >
          ← Previous
        </button>
        <button
          onClick={nextStep}
          disabled={step === steps.length - 1}
          className="px-4 py-2 rounded-xl bg-amber-400 text-amber-900 hover:bg-amber-500 disabled:opacity-50"
        >
          Next →
        </button>
      </div>

      {/* Finalize */}
      {step === steps.length - 1 && (
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="mt-8 px-6 py-3 bg-amber-700 text-white rounded-xl shadow-lg hover:bg-amber-800"
        >
          Add to Cart
        </motion.button>
      )}
    </div>
  );
}
