"use client";

import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

export default function DeleteModal({ isOpen, onClose, user, onUserDeleted }) {
  const [loading, setLoading] = useState(false);
  const modalRef = useRef(null);
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("keydown", handleEscapeKey);
      document.body.style.overflow = "hidden"; 
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscapeKey);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, onClose]);

  // ✅ Handle delete action
  const handleDelete = async () => {
    if (!user?._id) return;
    try {
      setLoading(true);
      await axios.delete(`${API_URL}/api/admin/users/${user._id}`);
      if (onUserDeleted) onUserDeleted(user._id); // update table
      onClose();
    } catch (error) {
      console.error("Error deleting user:", error);
      alert("Failed to delete user. Try again.");
    } finally {
      setLoading(false);
    }
  };
  

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 transition-opacity duration-300">
      <div
        ref={modalRef}
        className="bg-zinc-900 text-zinc-100 rounded-xl shadow-lg border border-zinc-700 w-[90%] max-w-sm p-6 relative animate-fadeIn"
      >
        <h2 className="text-lg font-semibold mb-3 text-red-500 flex items-center gap-2">
          ⚠️ Confirm Deletion
        </h2>
        <p className="text-zinc-300 mb-6">
          Are you sure you want to delete{" "}
          <span className="font-medium text-white">
            {user?.name || "this user"}
          </span>
          ? This action cannot be undone.
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={loading}
            className="bg-zinc-800 text-zinc-300 px-4 py-2 rounded-md hover:bg-zinc-700 transition disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={loading}
            className={`px-4 py-2 rounded-md transition ${
              loading
                ? "bg-red-800 text-zinc-400 cursor-not-allowed"
                : "bg-red-600 hover:bg-red-500 text-white"
            }`}
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
