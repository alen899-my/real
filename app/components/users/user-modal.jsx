"use client";

import { X } from "lucide-react";

export default function UserModal({ open, onClose, children, title }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[999]">
      <div className="bg-neutral-900 border border-neutral-700 rounded-xl w-full max-w-lg p-6 relative shadow-xl animate-fadeIn">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-200"
        >
          <X size={22} />
        </button>

        <h2 className="text-xl font-semibold text-white mb-4">{title}</h2>

        {children}
      </div>
    </div>
  );
}
