"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import axios from "axios";
import { GalleryVerticalEnd } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
} from "@/components/ui/field";
import logincover from "@/public/images/logincover.jpg";
import { cn } from "@/lib/utils";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function ResetPasswordPage() {
  const { token } = useParams();
  const router = useRouter();

  const [isValidToken, setIsValidToken] = useState<boolean | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  // ✅ Check token validity on load
  useEffect(() => {
    const verifyToken = async () => {
      try {
        const res = await axios.post(`${API_URL}/api/auth/verify-token`, { token });
        if (res.data.valid) {
          setIsValidToken(true);
        } else {
          setIsValidToken(false);
        }
      } catch (err) {
        setIsValidToken(false);
      }
    };
    verifyToken();
  }, [token]);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirm) {
      setMessage("❌ Passwords do not match");
      setIsError(true);
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`${API_URL}/api/auth/reset-password`, {
        token,
        newPassword,
      });

      setIsError(false);
      setMessage("✅ " + res.data.message);
      setTimeout(() => router.push("/auth/login"), 1500);
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message || "❌ Reset failed. Please try again.";
      setIsError(true);
      setMessage(errorMessage);
      setTimeout(() => router.push("/auth/login"), 2000);
    } finally {
      setLoading(false);
    }
  };

  
  if (isValidToken === null) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Verifying link...</p>
      </div>
    );
  }

  if (isValidToken === false) {
    return (
      <div className="flex items-center justify-center min-h-screen text-center">
        <div>
          <h2 className="text-2xl font-semibold text-black">Invalid or Expired Link</h2>
          <p className="mt-2 text-gray-500">Please request a new password reset link.</p>
          <Button className="mt-4" onClick={() => router.push("/auth/login")}>
            Request New Link
          </Button>
        </div>
      </div>
    );
  }

  // ✅ If token is valid — show reset form
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-medium">
            <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
              <GalleryVerticalEnd className="size-4" />
            </div>
            Vst Inc
          </a>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm">
            <form
              onSubmit={handleReset}
              className={cn(
                "flex flex-col gap-6 w-full bg-white dark:bg-zinc-900 p-6 rounded-xl shadow-md border border-gray-100 dark:border-zinc-800 transition-all"
              )}
            >
              <div className="text-center">
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
                  Reset Password
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Enter and confirm your new password below.
                </p>
              </div>

              {message && (
                <div
                  className={`text-center text-sm rounded-md p-2 border ${
                    isError
                      ? "bg-red-100 border-red-300 text-red-700"
                      : "bg-green-100 border-green-300 text-green-700"
                  }`}
                >
                  {message}
                </div>
              )}

              <FieldGroup>
                <Field>
                  <FieldLabel>New Password</FieldLabel>
                  <Input
                    type="password"
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />
                </Field>

                <Field>
                  <FieldLabel>Confirm Password</FieldLabel>
                  <Input
                    type="password"
                    placeholder="Confirm new password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    required
                  />
                </Field>

                <Button type="submit" disabled={loading}>
                  {loading ? "Resetting..." : "Reset Password"}
                </Button>

                <FieldDescription className="text-center mt-3">
                  Remembered your password?{" "}
                  <button
                    type="button"
                    onClick={() => router.push("/auth/login")}
                    className="text-blue-600 hover:underline font-medium"
                  >
                    Back to Login
                  </button>
                </FieldDescription>
              </FieldGroup>
            </form>
          </div>
        </div>
      </div>

      <div className="bg-muted relative hidden lg:block">
        <Image
          src={logincover}
          alt="Reset password background"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  );
}
