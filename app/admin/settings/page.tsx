"use client";

import Image from "next/image";
import back from "@/lib/back.jpg";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Mail, UserCircle2, X } from "lucide-react";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar"; 
interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  Department: string;
  role: string;
}

const AdminSetting = () => {
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    Department: "",
  });

  const router = useRouter();
  const { open } = useSidebar(); // ✅ Track sidebar state

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const res = await axios.get("http://localhost:5000/api/admin/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to fetch user");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [router]);

  const handleEditClick = () => {
    if (!user) return;
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      Department: user.Department,
    });
    setIsEditing(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await axios.put(
        "http://localhost:5000/api/admin/profile",
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setUser(res.data);
      setIsEditing(false);
    } catch (err) {
      alert("Failed to update profile");
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-600 text-lg">
        Loading...
      </div>
    );

  if (error)
    return (
      <div className="flex justify-center items-center min-h-screen text-red-600 text-lg">
        {error}
      </div>
    );

  if (!user)
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-600 text-lg">
        No user found
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-gray-100 relative mt-7">
      {/* ✅ Sidebar Trigger - Moves with Sidebar */}
      <div
        className={`
          fixed top-[5rem] z-[100] 
          ${open ? "left-[17rem]" : "left-[0rem]"}
        `}
      >
        
      </div>

      {/* Header Banner */}
      <div className="relative h-48 w-full -mt-9">
        
        <div className="absolute inset-0 bg-gray-200" />

        {/* Profile Icon */}
        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2">
          <div className="w-32 h-32 bg-white rounded-full border-4 border-white shadow-lg flex items-center justify-center">
            <UserCircle2 className="w-20 h-20 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Profile Section */}
      <div className="pt-24 flex flex-col items-center px-4">
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
          {user.name}
        </h1>
        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mt-1">
          <Mail className="w-4 h-4" />
          <span>{user.email}</span>
        </div>
        <div className="mt-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm font-medium rounded-full">
          {user.role}
        </div>

        <div className="flex gap-6 mt-3 border-b border-gray-200 dark:border-zinc-700 pb-2 text-gray-500 dark:text-gray-400">
          <button className="text-gray-800 dark:text-gray-100 font-medium border-b-2 border-indigo-500 pb-1">
            Profile
          </button>
        </div>

        {/* Profile Card */}
        <div className="mt-8 w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-2xl shadow-md border border-gray-100 dark:border-zinc-800 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
              Account Details
            </h2>
            <button
              onClick={handleEditClick}
              className="px-4 py-2 text-sm bg-black dark:bg-white text-white dark:text-black rounded-md hover:bg-gray-700 dark:hover:bg-gray-200"
            >
              Edit
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700 dark:text-gray-300">
            <div>
              <p className="font-medium text-gray-800 dark:text-gray-100">Name</p>
              <p className="text-gray-500 dark:text-gray-400">{user.name}</p>
            </div>
            <div>
              <p className="font-medium text-gray-800 dark:text-gray-100">Email</p>
              <p className="text-gray-500 dark:text-gray-400">{user.email}</p>
            </div>
            <div>
              <p className="font-medium text-gray-800 dark:text-gray-100">Phone</p>
              <p className="text-gray-500 dark:text-gray-400">{user.phone}</p>
            </div>
            <div>
              <p className="font-medium text-gray-800 dark:text-gray-100">Department</p>
              <p className="text-gray-500 dark:text-gray-400">{user.Department}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[200]">
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 w-96 shadow-lg relative border border-zinc-700/40">
            <button
              onClick={() => setIsEditing(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-100">
              Edit Profile
            </h3>

            <div className="flex flex-col gap-3">
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="border border-gray-300 dark:border-zinc-700 rounded-md p-2 bg-white dark:bg-zinc-800 text-gray-900 dark:text-gray-100"
                placeholder="Name"
              />
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="border border-gray-300 dark:border-zinc-700 rounded-md p-2 bg-white dark:bg-zinc-800 text-gray-900 dark:text-gray-100"
                placeholder="Email"
              />
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="border border-gray-300 dark:border-zinc-700 rounded-md p-2 bg-white dark:bg-zinc-800 text-gray-900 dark:text-gray-100"
                placeholder="Phone"
              />
              <input
                name="Department"
                value={formData.Department}
                onChange={handleChange}
                className="border border-gray-300 dark:border-zinc-700 rounded-md p-2 bg-white dark:bg-zinc-800 text-gray-900 dark:text-gray-100"
                placeholder="Department"
              />

              <button
                onClick={handleSave}
                className="mt-4 bg-black dark:bg-white text-white dark:text-black py-2 rounded-md hover:bg-gray-700 dark:hover:bg-gray-200 transition"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSetting;
