"use client";

import React, { useEffect, useState,useRef } from "react";
import axios from "axios";

export default function View({ isOpen, onClose, user }) {
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const modalRef = useRef(null);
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
-      
+       setUserDetails(res.data || null); 
      } catch (err) {
        console.error("Error fetching user details:", err);
        setError("Failed to load user details");
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [isOpen, user?._id]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div ref={modalRef} className="bg-zinc-900 text-zinc-100 rounded-xl shadow-lg border border-zinc-700 w-[90%] max-w-md p-6 relative">
        <h2 className="text-xl font-semibold mb-4">User Details</h2>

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
          <div className="space-y-2">
            <p>
              <strong>Name:</strong> {userDetails.name}
            </p>
            <p>
              <strong>Email:</strong> {userDetails.email}
            </p>
            <p>
              <strong>Phone:</strong> {userDetails.phone}
            </p>
            <p>
              <strong>Department:</strong> {userDetails.Department}
            </p>
            {userDetails.role && (
              <p>
                <strong>Role:</strong> {userDetails.role}
              </p>
            )}
            {userDetails.createdAt && (
              <p className="text-sm text-zinc-400">
                Joined: {new Date(userDetails.createdAt).toLocaleDateString()}
              </p>
            )}
          </div>
        ) : (
          <p className="text-zinc-400">No details available.</p>
        )}

        <div className="mt-5 flex justify-end">
          <button
            onClick={onClose}
            className="bg-zinc-800 px-4 py-2 rounded-md hover:bg-zinc-700 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
