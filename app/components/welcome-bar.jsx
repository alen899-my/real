"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function WelcomeBar() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [dateTime, setDateTime] = useState("");

  useEffect(() => {
    // Update time every second
    const interval = setInterval(() => {
      const now = new Date();

      const formatted = now.toLocaleString("en-IN", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });

      setDateTime(formatted);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    async function loadUser() {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await fetch("/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          return;
        }

        const data = await res.json();
        setUser(data.user);
      } catch (err) {
        console.error("Failed to fetch user", err);
      }
    }

    loadUser();
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  }

  return (
    <div className="w-full bg-neutral-900 border-b border-neutral-800 text-gray-100 p-4 flex items-center justify-between">

      {/* WELCOME TEXT */}
      <div>
        {user && (
          <p className="text-sm text-gray-400">
            Welcome back, <strong className="text-gray-200">{user.name}</strong>
          </p>
        )}
      </div>

      {/* RIGHT SIDE: DATE + TIME + LOGOUT */}
      <div className="flex items-center gap-6">

        {/* DATE + TIME */}
        <div className="text-right">
          <p className="text-xs text-gray-400 leading-tight">{dateTime}</p>
        </div>

        {/* LOGOUT BUTTON */}
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm rounded-md transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
