"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
   
      router.replace("/admin/dashboard");
    } else {

      router.replace("/auth/login");
    }
  }, [router]);

  return null;
}
