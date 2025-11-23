"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import logincover from "@/lib/logincover.jpg";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// ✅ Validation Schema (same as your reference)
const schema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
});

export default function LoginPage() {
  const router = useRouter();

  const [showSuccess, setShowSuccess] = useState(false);
  const [backendError, setBackendError] = useState("");

  // ▶ react-hook-form setup
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  // ▶ if already logged in, redirect
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) router.replace("/dashboard");
  }, [router]);

  // ▶ Handle login
  const onSubmit = async (form) => {
    setBackendError("");
    setShowSuccess(false);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Login failed");

      // Success banner
      setShowSuccess(true);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setTimeout(() => router.push("/dashboard"), 1500);
    } catch (e) {
      setBackendError(e.message);
      setShowSuccess(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-4 bg-gray-50">

      {/* ================= LEFT IMAGE (3/4 WIDTH) ================= */}
      <div className="relative hidden lg:block lg:col-span-3 h-screen">
        <Image
          src={logincover}
          alt="Login Background"
          className="absolute inset-0 h-full w-full object-cover"
          priority
        />
      </div>

      {/* ================= RIGHT LOGIN PANEL ================= */}
      <div className="flex flex-col justify-center px-8 py-12 bg-white shadow-xl h-screen overflow-auto">

        {/* Login Card */}
        <div className="bg-white border border-gray-200 p-8 rounded-2xl shadow-lg max-w-md w-full mx-auto">

          <h2 className="text-3xl font-semibold text-gray-900 mb-1">Login</h2>
          <p className="text-sm text-gray-600 mb-4">Enter your credentials to continue</p>

          {/* SUCCESS BANNER */}
          {showSuccess && (
            <div className="mb-3 text-sm text-green-700 bg-green-100 p-2 rounded-md border border-green-300 text-center">
              Logging in...
            </div>
          )}

          {/* BACKEND ERROR */}
          {backendError && (
            <div className="mb-3 text-sm text-red-700 bg-red-100 p-2 rounded-md border border-red-300 text-center">
              {backendError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                {...register("email")}
                className="w-full p-3 bg-white border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Enter your email"
              />
              {errors.email && (
                <p className="text-red-600 text-sm">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                {...register("password")}
                className="w-full p-3 bg-white border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Enter your password"
              />
              {errors.password && (
                <p className="text-red-600 text-sm">{errors.password.message}</p>
              )}
            </div>

            {/* Submit */}
            <button
              className="w-full p-3 bg-black hover:bg-gray-800 text-white rounded-full font-medium transition shadow-md"
            >
              Login
            </button>
          </form>

          {/* Signup Link */}
          <p className="text-center text-sm text-gray-600 mt-4">
            Don’t have an account?{" "}
            <a
              href="/signup"
              className="text-blue-600 hover:text-blue-800 underline font-medium"
            >
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
