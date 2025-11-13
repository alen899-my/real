"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { UserCircle2, Mail } from "lucide-react";

const RecentUsers = () => {
  const [users, setUsers] = useState([]);
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  useEffect(() => {
    const fetchRecentUsers = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/admin/recent`);
        setUsers(res.data);
      } catch (err) {
        console.error("Error fetching recent users:", err);
      }
    };
    fetchRecentUsers();
  }, []);

  return (
    <div className="bg-white text-black rounded-2xl shadow-md p-5 w-full">
      <h2 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">
        Recent Registered Users
      </h2>

      {users.length === 0 ? (
        <p className="text-gray-400 text-sm">No users found.</p>
      ) : (
        <div className="flex flex-wrap gap-20 justify-start">
          {users.map((user) => (
            <div
              key={user._id}
              className="bg-[#1E293B] p-4 rounded-xl w-56 hover:bg-[#334155] transition flex flex-col items-center text-center"
            >
              <UserCircle2 className="text-gray-400 w-10 h-10 mb-2" />
              <p className="font-medium text-gray-100 truncate w-full">
                {user.name}
              </p>
              <div className="flex items-center justify-center gap-1 text-sm text-gray-400">
                <Mail className="w-3 h-3" />
                <span className="truncate">{user.email}</span>
              </div>
              <span className="text-xs text-gray-400 mt-1">
                {user.Department}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentUsers;
