"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// ✅ Validation schema
const schema = yup.object().shape({
  name: yup
    .string()
    .trim()
    .matches(/^[A-Za-z]+(?:\s[A-Za-z]+)*$/, "Enter a valid name (letters only)")
    .min(3, "Name must be at least 3 characters long")
    .required("Name is required"),
  email: yup.string().trim().email("Invalid email format").required("Email is required"),
  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
    .required("Phone number is required"),
  Department: yup
    .string()
    .trim()
    .min(2, "Department must be at least 2 characters long")
    .required("Department is required"),
  password: yup.string().min(3, "Password must be at least 3 characters").required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords do not match")
    .required("Confirm password is required"),
});
const API_URL = process.env.NEXT_PUBLIC_API_URL;
export function SignupForm({
  className,
  onUserAdded, // optional callback for admin usage
  ...props
}: React.ComponentProps<"form"> & { onUserAdded?: () => void }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // ✅ Added ref for outside click detection
  const formRef = useRef<HTMLFormElement>(null);

  // ✅ Added close logic for click outside & ESC
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (formRef.current && !formRef.current.contains(event.target as Node)) {
        onUserAdded?.(); // trigger close if open
      }
    }

    function handleEsc(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onUserAdded?.(); // trigger close if ESC pressed
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [onUserAdded]);

  // ✅ Check if token exists (admin mode)
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setIsAdminMode(true);
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  // ✅ Submit Handler
  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      if (token) {
        // ✅ Admin adding a user
        await axios.post(`${API_URL}/api/auth/signup`, data, {
          headers: { Authorization: `Bearer ${token}` },
        });

        alert("✅ User added successfully!");
        reset();
        onUserAdded?.(); // callback to refresh list
      } else {
        // ✅ Regular signup
        await axios.post(`${API_URL}/api/auth/signup`, data);
        setShowSuccess(true);
        reset();
        setTimeout(() => router.push("/auth/login"), 1200);
      }
    } catch (err: any) {
      console.error("Error:", err);
      alert(err.response?.data?.message || "Action failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      ref={formRef} // ✅ added reference
      className={cn(
        "flex flex-col gap-6 max-w-md mx-auto bg-white rounded-lg shadow-md p-6 animate-slideUp",
        className
      )}
      onSubmit={handleSubmit(onSubmit)}
      {...props}
    >
      {/* ✅ Success Message */}
      {showSuccess && (
        <div className="w-full text-center text-sm p-3 mt-2 rounded-md bg-green-100 text-green-800 border border-green-300">
          ✅ Account created successfully!{" "}
          <Link
            href="/auth/login"
            className="font-medium text-green-700 underline hover:text-green-900 ml-1"
          >
            Login
          </Link>
        </div>
      )}

      <FieldGroup>
        <div className="flex flex-col items-center text-center">
          <h1 className="text-2xl font-bold">
            {isAdminMode ? "Add New User" : "Create your account"}
          </h1>
          <p className="text-muted-foreground text-sm">
            {isAdminMode
              ? "Fill in the details below to add a new user."
              : "Fill in the form below to create your account."}
          </p>
        </div>

        {/* Name */}
        <Field>
          <FieldLabel htmlFor="name">Full Name</FieldLabel>
          <Input id="name" type="text" placeholder="John Doe" {...register("name")} />
          {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
        </Field>

        {/* Email */}
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input id="email" type="email" placeholder="m@example.com" {...register("email")} />
          {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
        </Field>

        {/* Phone */}
        <Field>
          <FieldLabel htmlFor="phone">Phone</FieldLabel>
          <Input id="phone" type="text" placeholder="9876543210" {...register("phone")} />
          {errors.phone && <p className="text-sm text-red-600">{errors.phone.message}</p>}
        </Field>

        {/* Department */}
        <Field>
          <FieldLabel htmlFor="Department">Department</FieldLabel>
          <Input id="Department" type="text" placeholder="Computer Science" {...register("Department")} />
          {errors.Department && <p className="text-sm text-red-600">{errors.Department.message}</p>}
        </Field>

        {/* Password */}
        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input id="password" type="password" {...register("password")} />
          {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
          <FieldDescription>Must be at least 3 characters long.</FieldDescription>
        </Field>

        {/* Confirm Password */}
        <Field>
          <FieldLabel htmlFor="confirm-password">Confirm Password</FieldLabel>
          <Input id="confirm-password" type="password" {...register("confirmPassword")} />
          {errors.confirmPassword && (
            <p className="text-sm text-red-600">{errors.confirmPassword.message}</p>
          )}
        </Field>

        {/* Submit Button */}
        <Field>
          <Button type="submit" disabled={loading} className="w-full">
            {loading
              ? isAdminMode
                ? "Adding..."
                : "Creating..."
              : isAdminMode
              ? "Add User"
              : "Create Account"}
          </Button>
        </Field>

        {/* Regular Signup Footer */}
        {!isAdminMode && (
          <>
            <FieldSeparator>Or continue with</FieldSeparator>
            <Field>
              <Button variant="outline" type="button">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 mr-2"
                >
                  <path
                    d="M12 .297c-6.63 0-12 5.373-12 12..."
                    fill="currentColor"
                  />
                </svg>
                Sign up with GitHub
              </Button>

              <FieldDescription className="px-6 text-center mt-3">
                Already have an account?{" "}
                <Link href="/auth/login" className="text-primary underline hover:no-underline">
                  Log in
                </Link>
              </FieldDescription>
            </Field>
          </>
        )}
      </FieldGroup>
    </form>
  );
}

/* ✅ Add in your globals.css (for animation)
@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-slideUp {
  animation: slideUp 0.25s ease-out forwards;
}
*/
