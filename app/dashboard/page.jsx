"use client";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function DashboardPage() {
  // Dummy Chart Data
  const salesData = [
    { name: "Mon", value: 20 },
    { name: "Tue", value: 45 },
    { name: "Wed", value: 32 },
    { name: "Thu", value: 55 },
    { name: "Fri", value: 38 },
    { name: "Sat", value: 72 },
    { name: "Sun", value: 60 },
  ];

  const lineData = [
    { name: "Jan", users: 100 },
    { name: "Feb", users: 180 },
    { name: "Mar", users: 140 },
    { name: "Apr", users: 230 },
    { name: "May", users: 190 },
  ];

  return (
    <div className="w-full min-h-screen p-6 text-gray-200 bg-neutral-950">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6">Dashboard Overview</h1>

      {/* TOP CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-7">

        <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-xl shadow-lg">
          <p className="text-gray-400 text-sm">Total Users</p>
          <h2 className="text-3xl font-semibold mt-2">1,249</h2>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-xl shadow-lg">
          <p className="text-gray-400 text-sm">Active Sessions</p>
          <h2 className="text-3xl font-semibold mt-2">82</h2>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-xl shadow-lg">
          <p className="text-gray-400 text-sm">Monthly Sales</p>
          <h2 className="text-3xl font-semibold mt-2">$12,530</h2>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-xl shadow-lg">
          <p className="text-gray-400 text-sm">Pending Tickets</p>
          <h2 className="text-3xl font-semibold mt-2">17</h2>
        </div>

      </div>

      {/* CHARTS SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* BAR CHART CARD */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 shadow-xl">
          <h2 className="text-xl font-semibold mb-4">Weekly Sales</h2>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="name" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip />
                <Bar dataKey="value" fill="#3b82f6" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* LINE CHART CARD */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 shadow-xl">
          <h2 className="text-xl font-semibold mb-4">User Growth</h2>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="name" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip />
                <Line type="monotone" dataKey="users" stroke="#22c55e" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* ACTIVITY LIST */}
      <div className="mt-8 bg-neutral-900 border border-neutral-800 rounded-xl p-6 shadow-xl">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>

        <div className="space-y-4 text-gray-300">
          <p>• John updated his profile</p>
          <p>• New user registered: <span className="text-blue-400">david@example.com</span></p>
          <p>• Sales report generated</p>
          <p>• Server backup completed</p>
        </div>
      </div>

    </div>
  );
}
