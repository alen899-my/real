"use client";

import Image from "next/image";
import cover from "@/lib/cover.jpg";
import SignupForm from "../components/SignupForm";

export default function SignupPage() {
  return (
    <div className="flex w-full min-h-screen bg-gray-50">

      {/* LEFT SIDE */}
      <div className="relative hidden lg:block lg:w-3/5 h-screen">
        <Image src={cover} fill className="object-cover" alt="Signup" priority />
      </div>

      {/* RIGHT SIDE FORM */}
      <div className="w-full lg:w-2/5 flex flex-col justify-center items-center px-8 py-6 bg-white shadow-md h-screen overflow-hidden">
        <div className="w-full h-full overflow-auto flex flex-col items-center py-4">
          <h1 className="text-4xl font-bold text-gray-900">Signup</h1>
          <h3 className="text-gray-500 mb-3">Enter your details to continue</h3>

          {/* The full signup page still uses same form */}
          <SignupForm />
        </div>
      </div>
    </div>
  );
}
