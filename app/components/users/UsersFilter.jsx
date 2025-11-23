"use client";

import { useState } from "react";
import { Search } from "lucide-react";

export default function UsersFilter({ onChange }) {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");

  function applyFilters() {
    onChange({ search, department });
  }

  return (
    <div className="w-full p-3 rounded flex items-center gap-3 -mt-6">

      {/* Search Box */}
      <div className="relative flex items-center">
        <Search className="absolute left-2 text-gray-400 w-4 h-4" />
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-8 pr-3 py-1.5 w-40 bg-neutral-800 text-gray-200 border border-neutral-700 rounded text-sm"
        />
      </div>

      {/* Department Filter */}
      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
        className="px-3 py-1.5 bg-neutral-800 text-gray-200 border border-neutral-700 rounded text-sm"
      >
        <option value="">Department</option>
        <option value="HR">HR</option>
        <option value="Sales">Sales</option>
        <option value="Tech">Tech</option>
        <option value="Marketing">Marketing</option>
      </select>

      {/* Apply Button */}
      <button
        onClick={applyFilters}
        className="px-4 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded text-sm"
      >
        Apply
      </button>

    </div>
  );
}
