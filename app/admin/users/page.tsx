"use client";

import React, { useState } from "react";
import TableWithPaginationDemo from "@/components/customized/table/table-05";
import { SignupForm } from "@/components/signup-form";

const Page = () => {
  const [showAddUserForm, setShowAddUserForm] = useState(false);

  // ✅ Add a state to trigger table reload when a new user is added
  const [refreshKey, setRefreshKey] = useState(0);

  // ✅ This function runs after a new user is successfully added
 const handleUserAdded = () => {
  setShowAddUserForm(false); // ✅ close modal
  setRefreshKey((prev) => prev + 1); // ✅ refresh table
};


  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="flex items-center justify-between border-b transform translate-x-10 -translate-y-10 border-gray-300 p-4">
        <h1 className="text-3xl font-bold text-gray-700 tracking-tight flex items-center gap-3">
          
          Manage Users
        </h1>

        {/* Add User Button */}
       <button
  onClick={() => setShowAddUserForm(true)}
  className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-zinc-100 text-sm font-medium rounded-md transition-colors mr-12 "
>
  + Add User
</button>

      </div>

      {/* ✅ Table Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 transform -translate-y-6 -mt-7">
        {/* 
          Pass `key={refreshKey}` so table re-mounts (triggers useEffect + refetch)
        */}
        <TableWithPaginationDemo key={refreshKey} />
      </div>

      {/* ✅ Add User Modal */}
      {showAddUserForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="relative bg-white dark:bg-zinc-900 rounded-xl shadow-lg w-full max-w-lg mx-auto p-6">
            {/* Close button */}
            <button
              onClick={() => setShowAddUserForm(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 dark:hover:text-zinc-200 text-2xl font-bold" 
            >
              ×
            </button>

            {/* SignupForm passes callback to refresh the table */}
            <SignupForm onUserAdded={handleUserAdded} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Page;
