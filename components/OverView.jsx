"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Users, Building2, CalendarDays } from "lucide-react";

const Overview = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/admin/stats`);
        setStats(res.data);
      } catch (err) {
        console.error("Failed to fetch stats", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-[200px] text-gray-500">
        Loading stats...
      </div>
    );

  if (!stats)
    return (
      <div className="flex justify-center items-center min-h-[200px] text-red-500">
        Failed to load stats
      </div>
    );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4">
      {/* Total Users */}
      <div className="flex flex-col items-center justify-center bg-black text-white p-4 rounded-xl shadow-md">
        <Users className="w-6 h-6 mb-1" />
        <h1 className="text-sm font-medium">Total Users</h1>
        <h2 className="text-xl font-bold">{stats.totalUsers}</h2>
      </div>

      {/* Departments */}
      <div className="flex flex-col items-center justify-center bg-gray-700 text-white p-4 rounded-xl shadow-md">
        <Building2 className="w-6 h-6 mb-1" />
        <h1 className="text-sm font-medium">Departments</h1>
        <h2 className="text-xl font-bold">{stats.totalDepartments}</h2>
      </div>

      {/* New This Month */}
      <div className="flex flex-col items-center justify-center bg-gray-900 text-white p-4 rounded-xl shadow-md">
        <CalendarDays className="w-6 h-6 mb-1" />
        <h1 className="text-sm font-medium">New This Month</h1>
        <h2 className="text-xl font-bold">{stats.newThisMonth}</h2>
      </div>
    </div>
  );
};

export default Overview;
