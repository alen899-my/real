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
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// ✅ Validation schemas
const loginSchema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
});

const forgotSchema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
});

// =============================================================
// ✅ Forgot Password Form (step 1)
// =============================================================
function ForgotPasswordForm({ onBack }: { onBack: () => void }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(forgotSchema),
  });

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      setError("");
      setSuccess(false);

      const res = await axios.post(`${API_URL}/api/auth/forgot-password`, data);

      // ✅ When successful
      if (res.status === 200) {
        setSuccess(true);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to send reset email");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5 max-w-sm mx-auto mt-8 bg-white rounded-lg p-6 shadow-md"
    >
      <h2 className="text-2xl font-semibold text-center text-gray-800">
        Forgot Password
      </h2>
      <p className="text-sm text-gray-500 text-center">
        Enter your registered email to receive a reset link.
      </p>

      {/* ✅ Success Message */}
      {success && (
        <div className="bg-green-100 border border-green-300 text-green-800 text-sm rounded-md p-3 text-center">
          📧 Password reset link sent! <br /> Please check your email inbox.
        </div>
      )}

      {/* ❌ Error Message */}
      {error && (
        <div className="bg-red-100 border border-red-300 text-red-800 text-sm rounded-md p-3 text-center">
          {error}
        </div>
      )}

      {!success && (
        <>
          <div>
            <FieldLabel>Email</FieldLabel>
            <Input
              type="email"
              placeholder="you@example.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-sm text-red-600 mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <Button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Reset Link"}
          </Button>
        </>
      )}

      <button
        type="button"
        onClick={onBack}
        className="text-sm text-blue-600 hover:underline text-center"
      >
        ← Back to Login
      </button>
    </form>
  );
}


// =============================================================
// ✅ Login Form
// =============================================================
export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const router = useRouter();
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showError, setShowError] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) router.replace("/admin/dashboard");
  }, [router]);

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      const res = await axios.post(`${API_URL}/api/auth/login`, data);
      const { token, user } = res.data;
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      router.push("/admin/dashboard");
    } catch {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  // ✅ If "Forgot password" is clicked, show that form
  if (showForgotPassword) {
    return <ForgotPasswordForm onBack={() => setShowForgotPassword(false)} />;
  }

  return (
    <form
      className={cn("flex flex-col gap-6", className)}
      onSubmit={handleSubmit(onSubmit)}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Login to your account</h1>
          <p className="text-muted-foreground text-sm">
            Enter your email and password to login
          </p>
        </div>

        {showError && (
          <div className="w-full text-center text-sm p-2 rounded-md bg-red-100 text-red-700 border border-red-300">
            ❌ Invalid email or password.
          </div>
        )}

        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="m@example.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>
          )}
        </Field>

        <Field>
          <div className="flex items-center">
            <FieldLabel>Password</FieldLabel>
            <button
              type="button"
              onClick={() => setShowForgotPassword(true)}
              className="ml-auto text-sm text-blue-600 hover:underline"
            >
              Forgot your password?
            </button>
          </div>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-sm text-red-600 mt-1">
              {errors.password.message}
            </p>
          )}
        </Field>

        <Field>
          <Button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </Button>
        </Field>

        <FieldSeparator>Or continue with</FieldSeparator>

        <Field>
          <Button variant="outline" type="button">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="h-4 w-4 mr-2"
            >
              <path
                d="M12 .297c-6.63 0-12 5.373-12 12..."
                fill="currentColor"
              />
            </svg>
            Login with GitHub
          </Button>

          <FieldDescription className="text-center mt-2">
            Don&apos;t have an account?{" "}
            <Link
              href="/auth/signup"
              className="text-primary underline hover:no-underline"
            >
              Sign up
            </Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
