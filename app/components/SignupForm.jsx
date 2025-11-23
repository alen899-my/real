"use client";

import { useRouter, useSearchParams } from "next/navigation";
import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  name: yup.string().trim()
    .matches(/^[A-Za-z]+(?:\s[A-Za-z]+)*$/, "Enter a valid name")
    .min(3, "Name must be at least 3 characters")
    .required("Name is required"),
  email: yup.string().trim().email("Invalid email").required("Email is required"),
  phone: yup.string().matches(/^[0-9]{10}$/, "Phone must be 10 digits").required(),
  department: yup.string().trim().min(2).required(),
  password: yup.string().min(3).required(),
  confirmPassword: yup.string().oneOf([yup.ref("password")], "Passwords do not match").required(),
});

export default function SignupForm({ asPopup = false, closePopup }) {
  const router = useRouter();
  const search = useSearchParams();
  const mode = search.get("mode");

  const [err, setErr] = React.useState("");
  const [success, setSuccess] = React.useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (form) => {
    setErr("");
    setSuccess(false);

    try {
     const endpoint = asPopup
  ? "/api/admin/add-user"
  : "/api/auth/signup";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Signup failed");

      // success only visible on full signup page
      if (!asPopup) setSuccess(true);

      if (asPopup && closePopup) {
        setTimeout(() => closePopup(), 500);
      }

    } catch (e) {
      setErr(e.message);
    }
  };

// --------------------------------------------------
// POPUP VERSION (with click-outside close)
// --------------------------------------------------
if (asPopup) {
  const handleOutside = (e) => {
    if (e.target.id === "signup-popup-overlay") {
      closePopup();
    }
  };

  return (
    <div
      id="signup-popup-overlay"
      onClick={handleOutside}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-[9999]"
    >
      <div
        className="bg-white text-black w-full max-w-md p-5 rounded-xl shadow-xl relative"
        onClick={(e) => e.stopPropagation()} // prevent closing on inside click
      >
        <button
          onClick={closePopup}
          className="absolute right-4 top-4 text-gray-500 hover:text-black"
        >
          ✕
        </button>

        <h1 className="text-2xl font-semibold text-center mb-1">Add User</h1>

        {err && (
          <div className="bg-red-100 text-red-700 px-3 py-2 rounded text-center text-sm mb-2">
            {err}
          </div>
        )}

        {renderForm()}
      </div>
    </div>
  );
}



  // --------------------------------------------------
  // FULL SIGNUP PAGE VERSION
  // --------------------------------------------------
  return (
    <div className="flex flex-col w-4/5">

      {success && !asPopup && (
  <div className="bg-green-100 text-green-700 px-4 py-2 rounded-md text-center text-sm mb-2">
    Signup Successful!
    <button
      onClick={() => router.push("/login")}
      className="text-green-800 font-semibold underline ml-1"
    >
      Click to Login
    </button>
  </div>
)}


      {err && (
        <div className="bg-red-100 text-red-700 px-4 py-2 rounded-md text-center text-sm mb-2">
          {err}
        </div>
      )}

      {renderForm()}

      {/* Already have account link (only for normal signup) */}
      <p className="text-sm text-gray-600 text-center mt-3">
        Already have an account?
        <a href="/login" className="text-blue-600 ml-1 hover:underline">Login</a>
      </p>
    </div>
  );

  // --------------------------------------------------
  // FORM UI (compact, clean)
  // --------------------------------------------------
  function renderForm() {
    return (
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">

        {/* NAME */}
        <label className="text-sm text-gray-700 mt-2">Name</label>
        <input {...register("name")}
          className="border px-3 py-2 rounded" placeholder="Enter your name" />
        <p className="text-red-600 text-xs">{errors.name?.message}</p>

        {/* EMAIL */}
        <label className="text-sm text-gray-700 mt-2">Email</label>
        <input {...register("email")}
          className="border px-3 py-2 rounded" placeholder="Enter your email" />
        <p className="text-red-600 text-xs">{errors.email?.message}</p>

        {/* PHONE */}
        <label className="text-sm text-gray-700 mt-2">Phone</label>
        <input {...register("phone")}
          className="border px-3 py-2 rounded" placeholder="Phone number" />
        <p className="text-red-600 text-xs">{errors.phone?.message}</p>

        {/* DEPARTMENT */}
        <label className="text-sm text-gray-700 mt-2">Department</label>
        <input {...register("department")}
          className="border px-3 py-2 rounded" placeholder="Department" />
        <p className="text-red-600 text-xs">{errors.department?.message}</p>

        {/* PASSWORD */}
        <label className="text-sm text-gray-700 mt-2">Password</label>
        <input type="password" {...register("password")}
          className="border px-3 py-2 rounded" placeholder="Enter password" />
        <p className="text-red-600 text-xs">{errors.password?.message}</p>

        {/* CONFIRM PASSWORD */}
        <label className="text-sm text-gray-700 mt-2">Confirm Password</label>
        <input type="password" {...register("confirmPassword")}
          className="border px-3 py-2 rounded" placeholder="Re-enter password" />
        <p className="text-red-600 text-xs">{errors.confirmPassword?.message}</p>

        <button className="bg-black text-white py-2 rounded-full mt-3">
          Submit
        </button>
      </form>
    );
  }
}
