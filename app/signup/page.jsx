"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { GalleryVerticalEnd } from "lucide-react";
import cover from "@/lib/cover.jpg";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function handleSignup(e) {
    e.preventDefault();
    setLoading(true);
    setErr("");

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Signup failed");

      // Store token & user
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Redirect to login
      router.push("/login");
    } catch (error) {
      setErr(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-4 bg-neutral-900 text-gray-100">
      
      {/* ================= LEFT IMAGE (3/4 SCREEN) ================= */}
      <div className="relative hidden lg:block lg:col-span-3">
        <Image
          src={cover}
          alt="Signup Background"
          className="absolute inset-0 h-full w-full object-cover rounded-r-[40px] shadow-2xl opacity-90 dark:brightness-[0.25]"
        />

        <div className="absolute bottom-10 left-10 text-white drop-shadow-xl">
          <h2 className="text-4xl font-bold">Create Your Account</h2>
          <p className="text-lg opacity-90 mt-1">Join us and get started today</p>
        </div>
      </div>

      {/* ================= RIGHT SIGNUP SECTION ================= */}
      <div className="flex flex-col justify-center px-8 py-14">
        
        {/* Branding */}
        <div className="flex items-center gap-3 mb-10 justify-center lg:justify-start">
          <div className="bg-blue-600 text-white w-11 h-11 rounded-md flex items-center justify-center shadow-md">
            <GalleryVerticalEnd className="w-5 h-5" />
          </div>
          <span className="text-2xl font-semibold tracking-wide">Vst Inc</span>
        </div>

        {/* Signup Card */}
        <div className="backdrop-blur-md bg-neutral-800/60 border border-neutral-700 p-8 rounded-2xl shadow-xl max-w-md w-full mx-auto">

          <h2 className="text-3xl font-semibold text-white mb-2">Sign Up</h2>
          <p className="text-sm text-gray-400 mb-6">
            Create an account to continue
          </p>

          {err && (
            <div className="mb-4 text-sm text-red-300 bg-red-800/40 p-2 rounded-md border border-red-700">
              {err}
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Full Name
              </label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full p-3 bg-neutral-900 border border-neutral-700 rounded-lg text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Your full name"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full p-3 bg-neutral-900 border border-neutral-700 rounded-lg text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="you@example.com"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Password
              </label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full p-3 bg-neutral-900 border border-neutral-700 rounded-lg text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="••••••••"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              disabled={loading}
              className="w-full p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create Account"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-400 mt-4">
            Already have an account?{" "}
            <a href="/login" className="text-blue-400 hover:text-blue-300 underline">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
