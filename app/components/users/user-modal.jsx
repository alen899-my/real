"use client";

import { motion, AnimatePresence } from "framer-motion";

export default function UserModal({ open, onClose, title, children }) {
  if (!open) return null;

  function handleOutside(e) {
    if (e.target.id === "modal-overlay") {
      onClose();
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        id="modal-overlay"
        onClick={handleOutside}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="w-[95%] max-w-md bg-neutral-900 border border-neutral-700 rounded-2xl shadow-2xl p-6 relative"
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 20 }}
          transition={{ duration: 0.2 }}
        >
          {/* HEADER */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-200">{title}</h2>

            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-200 text-xl"
            >
              ×
            </button>
          </div>

          {/* BODY */}
          <div className="text-gray-300">{children}</div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
