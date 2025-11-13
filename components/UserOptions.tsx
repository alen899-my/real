"use client";
import React from "react";

interface UserOptionsProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  selectedDepartment: string;
  setSelectedDepartment: (value: string) => void;
  onFilter: () => void;
}

const UserOptions: React.FC<UserOptionsProps> = ({
  searchQuery,
  setSearchQuery,
  selectedDepartment,
  setSelectedDepartment,
  onFilter,
}) => {
  return (
    <div className="flex justify-between items-center border-b border-gray-200 bg-white px-6 py-4">
      <div className="flex flex-wrap items-center gap-3">
        {/* Search Input */}
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search users..."
          className="w-64 border border-gray-300 rounded-lg px-3 py-2 text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400 transition"
        />

        {/* Department Filter */}
        <select
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-gray-400 transition"
        >
          <option value="">All Departments</option>
          <option value="HR">HR</option>
          <option value="IT">IT</option>
          <option value="Finance">Finance</option>
          <option value="Sales">Sales</option>
        </select>

        {/* Filter Button */}
        <button
          onClick={onFilter}
          className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 w-20 transition"
        >
          Filter
        </button>
      </div>
    </div>
  );
};

export default UserOptions;
