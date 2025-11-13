"use client";

import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

export default function UpdateModal({ isOpen, onClose, user, onUserUpdated }) {
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const modalRef = useRef(null);
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  // ✅ Close modal when clicking outside or pressing Escape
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
      document.body.style.overflow = "hidden"; // Prevent background scroll
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscapeKey);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, onClose]);

  // ✅ Fetch user details
  useEffect(() => {
    if (!isOpen || !user?._id) return;

    const fetchUserDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await axios.get(
          `${API_URL}/api/admin/users/${user._id}`
        );
        setUserDetails(res.data || null);
      } catch (err) {
        console.error("Error fetching user details:", err);
        setError("Failed to load user details");
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [isOpen, user?._id]);

  // ✅ Handle field changes
  const handleChange = (e) => {
    setUserDetails({ ...userDetails, [e.target.name]: e.target.value });
  };

  // ✅ Handle Update
  const handleUpdate = async () => {
    try {
      setSaving(true);
      const res = await axios.put(
        `${API_URL}/api/admin/users/${user._id}`,
        userDetails
      );
      if (onUserUpdated) onUserUpdated(res.data);
      onClose();
    } catch (err) {
      console.error("Update failed:", err);
      setError("Failed to update user");
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0  flex items-center justify-center z-50 transition-opacity duration-300"
    >
      {/* ✅ Outside click ref attached here */}
      <div
        ref={modalRef}
        className="bg-zinc-900 text-zinc-100 rounded-xl shadow-lg border border-zinc-700 w-[90%] max-w-md p-6 relative animate-fadeIn"
      >
        <h2 className="text-xl font-semibold mb-4">Update User</h2>

        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-zinc-400 hover:text-white text-lg"
        >
          ✕
        </button>

        {loading ? (
          <p className="text-zinc-400 animate-pulse">Loading user details...</p>
        ) : error ? (
          <p className="text-red-400">{error}</p>
        ) : userDetails ? (
          <div className="space-y-3">
            <input
              type="text"
              name="name"
              value={userDetails.name || ""}
              onChange={handleChange}
              placeholder="Name"
              className="w-full bg-zinc-800 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-600"
            />
            <input
              type="email"
              name="email"
              value={userDetails.email || ""}
              onChange={handleChange}
              placeholder="Email"
              className="w-full bg-zinc-800 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-600"
            />
            <input
              type="text"
              name="phone"
              value={userDetails.phone || ""}
              onChange={handleChange}
              placeholder="Phone"
              className="w-full bg-zinc-800 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-600"
            />
            <input
              type="text"
              name="Department"
              value={userDetails.Department || ""}
              onChange={handleChange}
              placeholder="Department"
              className="w-full bg-zinc-800 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-600"
            />
           
          </div>
        ) : (
          <p className="text-zinc-400">No details available.</p>
        )}

        <div className="mt-5 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="bg-zinc-800 px-4 py-2 rounded-md hover:bg-zinc-700 transition"
          >
            Cancel
          </button>
          <button
            disabled={saving}
            onClick={handleUpdate}
            className={`px-4 py-2 rounded-md transition ${
              saving
                ? "bg-zinc-700 text-zinc-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-500 text-white"
            }`}
          >
            {saving ? "Saving..." : "Update"}
          </button>
        </div>
      </div>
    </div>
  );
}
