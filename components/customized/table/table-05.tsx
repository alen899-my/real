"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import View from "@/components/View";
import UpdateModal from "@/components/UpdateModal";
import DeleteModal from "@/components/DeleteModal";
import view from "@/public/images/view.png";
import update from "@/public/images/update.png";
import dlt from "@/public/images/dlt.png";
import { SignupForm } from "@/components/signup-form"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import UserOptions from "@/components/UserOptions";

export default function UserTableWithPagination() {
  const [users, setUsers] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [updateModalOpen, setUpdateModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [pageLoading, setPageLoading] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [showAddUserForm, setShowAddUserForm] = useState(false);
  const limit = 8;
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  // Fetch Users with filters and pagination
  const fetchUsers = async (currentPage = 1, search = "", department = "") => {
    try {
      if (currentPage !== 1) setPageLoading(true);
      else setLoading(true);
      const res = await axios.get(
        `${API_URL}/api/admin/users?page=${currentPage}&limit=${limit}&search=${search}&department=${department}`
      );
      setUsers(res.data.users || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
      setPageLoading(false); // ✅ stops skeleton animation after pagination load
    }

  };


  // ✅ Corrected effect
  useEffect(() => {
    fetchUsers(page, searchQuery, selectedDepartment);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);


  // Filter handler
  const handleFilter = () => {
    setPage(1);
    fetchUsers(1, searchQuery, selectedDepartment);
  };

  // Pagination Controls
  const handlePrev = () => setPage((p) => Math.max(p - 1, 1));
  const handleNext = () => setPage((p) => Math.min(p + 1, totalPages));

  // Modal Handlers
  const handleView = (user: any) => {
    setSelectedUser(user);
    setViewModalOpen(true);
  };
  const handleUpdate = (user: any) => {
    setSelectedUser(user);
    setUpdateModalOpen(true);
  };
  const handleDeleteOpen = (user: any) => {
    setSelectedUser(user);
    setDeleteModalOpen(true);
  };
  const handleUserAdded = () => {
    setShowAddUserForm(false);
    fetchUsers(page, searchQuery, selectedDepartment);
  };
  const closeViewModal = () => setViewModalOpen(false);
  const closeUpdateModal = () => setUpdateModalOpen(false);
  const closeDeleteModal = () => setDeleteModalOpen(false);

  const handleUserUpdated = (updatedUser: any) => {
    setUsers((prev) =>
      prev.map((u) => (u._id === updatedUser._id ? updatedUser : u))
    );
  };


  const handleUserDeleted = async (deletedUserId: string) => {
    const newUsers = users.filter((u) => u._id !== deletedUserId);
    setUsers(newUsers);

    // If this was the last item on page
    if (newUsers.length === 0 && page > 1) {
      setPage((prev) => prev - 1);
    } else {
      // Otherwise, fetch again to fill from next page
      await fetchUsers(page, searchQuery, selectedDepartment);
    }
  };

  const SkeletonRow = () => (
    <TableRow className="animate-pulse">
      {Array.from({ length: 6 }).map((_, i) => (
        <TableCell key={i} className="px-6 py-3">
          <div className="h-4 bg-gray-200 dark:bg-zinc-800 rounded w-3/4"></div>
        </TableCell>
      ))}
    </TableRow>
  );

  return (
    <div className="relative w-full bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 rounded-xl shadow-md border border-zinc-200 dark:border-zinc-800 transition-all duration-300">
      {/* Toolbar */}
      <div className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 rounded-t-xl px-4 py-3">
        <UserOptions
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedDepartment={selectedDepartment}
          setSelectedDepartment={setSelectedDepartment}
          onFilter={handleFilter}

        />
      </div>
      {showAddUserForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="relative bg-white dark:bg-zinc-900 rounded-xl shadow-lg w-full max-w-lg mx-auto p-6 animate-fadeIn">
            {/* Close Button */}
            <button
              onClick={() => setShowAddUserForm(false)}
              className="absolute top-3 right-3 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 text-xl font-bold"
            >
              ×
            </button>

            {/* The Signup (Add User) Form */}
            <SignupForm onUserAdded={handleUserAdded} />
          </div>
        </div>
      )}

      {/* Table Section */}
      <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-zinc-400/50 scrollbar-track-transparent">
        {loading ? (
          <div className="flex justify-center items-center h-66">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-zinc-800 dark:border-zinc-300"></div>
          </div>
        ) : (
          <Table className="min-w-full text-sm transition-opacity duration-300"
            style={{ opacity: pageLoading ? 0.6 : 1 }}>
            <TableHeader className="bg-black dark:bg-zinc-900 text-white">
              <TableRow>
                {["#", "Name", "Email", "Phone", "Department", "Actions"].map(
                  (header, idx) => (
                    <TableHead
                      key={idx}
                      className={`text-xs text-white font-semibold uppercase tracking-wide ${header === "Actions" ? "text-right" : "text-left"
                        } px-6 py-3`}
                    >
                      {header}
                    </TableHead>
                  )
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {pageLoading
                ? Array.from({ length: limit }).map((_, i) => <SkeletonRow key={i} />)
                : users.length > 0 ? (
                  users.map((user, index) => (

                    <TableRow
                       key={user._id}
  className="
    odd:bg-white even:bg-zinc-50 
    dark:odd:bg-zinc-900 dark:even:bg-zinc-800/60
    hover:bg-zinc-100 dark:hover:bg-zinc-900/60 
    !important
  "
                    >
                      <TableCell className="px-6 py-3 font-medium">
                        {(page - 1) * limit + index + 1}
                      </TableCell>
                      <TableCell className="px-6 py-3">{user.name}</TableCell>
                      <TableCell className="px-6 py-3">{user.email}</TableCell>
                      <TableCell className="px-6 py-3">{user.phone}</TableCell>
                      <TableCell className="px-6 py-3">
                        <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded">
                          {user.Department || "—"}
                        </span>
                      </TableCell>
                      <TableCell className="px-6 py-3 text-right">
                        <div className="flex justify-end gap-2">
                          <ActionButton
                            label="View"
                            color="blue"
                            icon={view}
                            onClick={() => handleView(user)}
                          />
                          <ActionButton
                            label="Edit"
                            color="amber"
                            icon={update}
                            onClick={() => handleUpdate(user)}
                          />
                          <ActionButton
                            label="Delete"
                            color="red"
                            icon={dlt}
                            onClick={() => handleDeleteOpen(user)}
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="text-center py-12 text-zinc-500 dark:text-zinc-400"
                    >
                      No users found.
                    </TableCell>
                  </TableRow>
                )}
            </TableBody>
          </Table>
        )}
      </div>
      {totalPages > 1 && (
        <div className="
    sticky bottom-0 
    backdrop-blur-md  border-zinc-800 
    px-4 py-3 flex items-center justify-center 
    gap-2 text-sm overflow-x-auto whitespace-nowrap select-none
  ">

          {/* Prev Button */}
          <button
            onClick={handlePrev}
            disabled={page === 1}
            className={`px-3 py-1 rounded-md transition ${page === 1
              ? "opacity-40 cursor-not-allowed"
              : "hover:bg-white" // Simplified
              }`}
          >
            Prev
          </button>

          {/* First Page */}
          <button
            onClick={() => setPage(1)}
            className={`px-3 py-1 rounded-md transition ${page === 1
              ? "bg-zinc-100 text-black" // Simplified
              : "hover:bg-white"
              }`}
          >
            1
          </button>

          {/* Left Ellipsis */}
          {page > 3 && <span className="px-1 text-zinc-500">…</span>}

          {/* Middle Pages (Current Window) */}
          {Array.from({ length: totalPages })
            .slice(Math.max(1, page - 2), Math.min(totalPages - 1, page + 1))
            .map((_, i) => {
              const pageNumber = Math.max(1, page - 2) + i + 1;
              if (pageNumber === 1 || pageNumber === totalPages) return null;
              return (
                <button
                  key={pageNumber}
                  onClick={() => setPage(pageNumber)}
                  className={`px-3 py-1 rounded-md transition ${page === pageNumber
                    ? "bg-zinc-100 text-black" // Simplified
                    : "hover:bg-white"
                    }`}
                >
                  {pageNumber}
                </button>
              );
            })}

          {/* Right Ellipsis */}
          {page < totalPages - 2 && (
            <span className="px-1 text-zinc-500">…</span>
          )}

          {/* Last Page */}
          {totalPages > 1 && (
            <button
              onClick={() => setPage(totalPages)}
              className={`px-3 py-1 rounded-md transition ${page === totalPages
                ? "bg-zinc-100 text-black" // Simplified
                : "hover:bg-white"
                }`}
            >
              {totalPages}
            </button>
          )}

          {/* Next Button */}
          <button
            onClick={handleNext}
            disabled={page === totalPages}
            className={`px-3 py-1 rounded-md transition ${page === totalPages
              ? "opacity-40 cursor-not-allowed"
              : "hover:bg-white" // Simplified
              }`}
          >
            Next
          </button>

          {/* Go To Input */}
          <div className="flex items-center gap-1 pl-2">
            <span className="text-zinc-400">Go</span> {/* Simplified */}
            <input
              type="number"
              min={1}
              max={totalPages}
              placeholder={page.toString()}
              onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { // Added type
                if (e.key === "Enter") {
                  const value = parseInt((e.target as HTMLInputElement).value);
                  if (!isNaN(value)) {
                    let newPage = Math.min(Math.max(value, 1), totalPages);
                    setPage(newPage);
                    (e.target as HTMLInputElement).value = ''; // Added clear on enter
                  }
                }
              }}
              // Simplified classes for dark theme
              className="w-14 px-2 py-1 border-1 rounded-md text-center  text-black focus:outline-none focus:ring-1 focus:ring-zinc-400"
            />
            <span className="text-zinc-400">of {totalPages}</span> {/* Simplified */}
          </div>
        </div>
      )}
      {/* Modals */}
      {viewModalOpen && selectedUser && (
        <View
          isOpen={viewModalOpen}
          onClose={closeViewModal}
          user={selectedUser}
        />
      )}
      {updateModalOpen && selectedUser && (
        <UpdateModal
          isOpen={updateModalOpen}
          onClose={closeUpdateModal}
          user={selectedUser}
          onUserUpdated={handleUserUpdated}
        />
      )}
      {deleteModalOpen && selectedUser && (
        <DeleteModal
          isOpen={deleteModalOpen}
          onClose={closeDeleteModal}
          user={selectedUser}
          onUserDeleted={handleUserDeleted}
        />
      )}
    </div>
  );
}

// 🧩 Small reusable Action Button component
const ActionButton = ({
  label,
  color,
  icon,
  onClick,
}: {
  label: string;
  color: "blue" | "amber" | "red";
  icon: any;
  onClick: () => void;
}) => {
  const colorMap = {
    blue: "bg-blue-50 text-blue-700 hover:bg-blue-100",
    amber: "bg-amber-50 text-amber-700 hover:bg-amber-100",
    red: "bg-red-50 text-red-700 hover:bg-red-100",
  };

  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition ${colorMap[color]}`}
    >
      <Image src={icon} alt={label} width={16} height={16} />
      <span>{label}</span>
    </button>
  );
};
