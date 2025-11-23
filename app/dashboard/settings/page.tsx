"use client";

import { useEffect, useState } from "react";
import { User, Mail, Phone, Building2, Shield } from "lucide-react";

export default function SettingsPage() {
  const [user, setUser] = useState(null);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);

  // form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    fetchUserDetails();
  }, []);

  async function fetchUserDetails() {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setErr("Not logged in");
        return;
      }

      const res = await fetch("/api/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setUser(data.user);

      setName(data.user.name);
      setEmail(data.user.email);
      setDepartment(data.user.department || "");
      setPhone(data.user.phone || "");
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function saveChanges() {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("/api/auth/me", {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, department, phone }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setUser(data.user);
      setEditMode(false);
    } catch (e) {
      alert(e.message);
    }
  }

  if (loading) return <div className="text-gray-300">Loading...</div>;
  if (err) return <div className="text-red-400">{err}</div>;

  return (
    <div className="w-full min-h-screen px-6 py-10 bg-neutral-950 text-gray-200">

      {/* Page Header Section */}
      <div className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-6 flex items-center gap-4 shadow-lg">
        <div className="bg-blue-600/20 p-4 rounded-full border border-blue-600/30">
          <User className="w-10 h-10 text-blue-400" />
        </div>

        <div>
          <h1 className="text-3xl font-bold">Account Settings</h1>
          <p className="text-gray-400 text-sm">
            View and update your personal information
          </p>
        </div>
      </div>

      {/* MAIN CONTENT FULL WIDTH */}
      <div className="mt-8 w-full bg-neutral-900 border border-neutral-800 rounded-xl p-8 shadow-xl">

        {!editMode ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-gray-400" />
                <span className="text-lg"><b>Name:</b> {user.name}</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <span className="text-lg"><b>Email:</b> {user.email}</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <span className="text-lg"><b>Phone:</b> {user.phone || "—"}</span>
              </div>

              <div className="flex items-center gap-3">
                <Building2 className="w-5 h-5 text-gray-400" />
                <span className="text-lg"><b>Department:</b> {user.department || "—"}</span>
              </div>

              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-gray-400" />
                <span className="text-lg"><b>Role:</b> {user.role}</span>
              </div>

            </div>

            <p className="text-gray-500 mt-4 text-sm">
              Joined on: {new Date(user.createdAt).toDateString()}
            </p>

            <button
              onClick={() => setEditMode(true)}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg transition text-lg"
            >
              Edit Profile
            </button>
          </>
        ) : (
          <>
            {/* EDIT MODE */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <label className="text-sm text-gray-400">Full Name</label>
                <input
                  className="w-full mt-1 px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-lg"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm text-gray-400">Email</label>
                <input
                  className="w-full mt-1 px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-lg"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm text-gray-400">Phone</label>
                <input
                  className="w-full mt-1 px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-lg"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm text-gray-400">Department</label>
                <input
                  className="w-full mt-1 px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-lg"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                />
              </div>

            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={saveChanges}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-lg transition"
              >
                Save Changes
              </button>

              <button
                onClick={() => setEditMode(false)}
                className="flex-1 bg-neutral-700 hover:bg-neutral-600 text-white py-3 rounded-lg text-lg transition"
              >
                Cancel
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
