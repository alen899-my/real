"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { GalleryVerticalEnd } from "lucide-react";
import logincover from "@/lib/logincover.jpg";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setErr("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Login failed");

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      router.push("/dashboard");
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-4 bg-neutral-900 text-gray-100">

      {/* ================= LEFT IMAGE (3/4 WIDTH) ================= */}
      <div className="relative hidden lg:block lg:col-span-3">
        <Image
          src={logincover}
          alt="Login Background"
          className="absolute inset-0 h-full w-full object-cover rounded-r-[40px] shadow-2xl opacity-90 dark:brightness-50"
        />

        <div className="absolute bottom-10 left-10 text-white drop-shadow-xl">
          <h2 className="text-4xl font-bold">Welcome Back</h2>
          <p className="text-lg text-gray-200 opacity-90 mt-1">
            Login to access your dashboard
          </p>
        </div>
      </div>

      {/* ================= RIGHT LOGIN PANEL ================= */}
      <div className="flex flex-col justify-center px-8 py-14">

        {/* Branding */}
        <div className="flex items-center gap-3 mb-10 justify-center lg:justify-start">
          <div className="bg-primary text-primary-foreground w-11 h-11 rounded-md flex items-center justify-center shadow-md bg-blue-600">
            <GalleryVerticalEnd className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-semibold tracking-wide">Vst Inc</span>
        </div>

        {/* Login Card */}
        <div className="backdrop-blur-md bg-neutral-800/60 border border-neutral-700 p-8 rounded-2xl shadow-xl max-w-md w-full mx-auto">

          <h2 className="text-3xl font-semibold text-white mb-2">Login</h2>
          <p className="text-sm text-gray-400 mb-6">
            Enter your credentials to continue
          </p>

          {err && (
            <div className="mb-4 text-sm text-red-300 bg-red-800/40 p-2 rounded-md border border-red-700">
              {err}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className="w-full p-3 bg-neutral-900 border border-neutral-700 rounded-lg text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Enter your email"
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
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                className="w-full p-3 bg-neutral-900 border border-neutral-700 rounded-lg text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Enter your password"
                required
              />
            </div>

            {/* Submit */}
            <button
              disabled={loading}
              className="w-full p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          {/* Signup */}
          <p className="text-center text-sm text-gray-400 mt-4">
            Don’t have an account?{" "}
            <a
              href="/signup"
              className="text-blue-400 hover:text-blue-300 underline"
            >
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
