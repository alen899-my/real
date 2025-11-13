"use client";

import React, { useEffect, useState } from "react";

const WelcomeBar = () => {
  const [user, setUser] = useState<{ name?: string }>({});
  const [dateTime, setDateTime] = useState<string>("");

  
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch {
          setUser({});
        }
      }
    }
  }, []);

  // Live clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleString("en-IN", {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setDateTime(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.location.href = "/auth/login";
  };

  return (
    <div className="bg-zinc-900 border-none border-zinc-800 px-6 py-4 flex justify-between items-center shadow-sm">
      {/* Left side — Welcome message */}
      <div>
        <h1 className="text-lg font-semibold text-zinc-100 tracking-wide">
          Welcome, <span className="text-white">{user?.name || "Guest"}</span>
        </h1>
        <p className="text-sm text-zinc-400 mt-1">{dateTime}</p>
      </div>

      {/* Right side — Logout button */}
      <button
        onClick={handleLogout}
        className="px-4 py-2 bg-zinc-800 text-zinc-100 rounded-md hover:bg-zinc-700 transition-colors"
      >
        Logout
      </button>
    </div>
  );
};

export default WelcomeBar;
