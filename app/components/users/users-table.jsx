"use client";

import { useEffect, useState, useCallback } from "react";
import UserModal from "./user-modal";
import ViewUserButton from "./view-user-button";
import EditUserButton from "./edit-user-button";
import DeleteUserButton from "./delete-user-button";
import UsersFilter from "./UsersFilter"
const DEFAULT_LIMIT = 10;

export default function UsersTable() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  // pagination
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(DEFAULT_LIMIT);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  // modal
  const [selectedUser, setSelectedUser] = useState(null);
  const [mode, setMode] = useState(null);

  // edit fields
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editRole, setEditRole] = useState("");
  const [editDepartment, setEditDepartment] = useState("");

  const [saveLoading, setSaveLoading] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [fetchLoading, setFetchLoading] = useState(false);

  // FETCH USERS
const fetchUsers = useCallback(
  async (p = 1, lim = limit) => {
    try {
      setFetchLoading(true);

      const query = new URLSearchParams({
        page: p,
        limit: lim,
        search: search || "",
        department: department || "",
      });

      const res = await fetch(`/api/users?${query.toString()}`);
      const data = await res.json();

      if (!res.ok) throw new Error(data?.error || "Failed to load users");

      setUsers(data.users);
      setPage(data.meta.page);
      setLimit(data.meta.limit);
      setTotalPages(data.meta.totalPages);
      setTotal(data.meta.total);
    } catch (error) {
      setErr(error.message);
    } finally {
      setLoading(false);
      setFetchLoading(false);
    }
  },
  [limit, search, department]   // 👈 added
);

  useEffect(() => {
    fetchUsers(1, limit);
  }, []);

useEffect(() => {
  fetchUsers(1, limit);
}, [limit, search, department]);


  const gotoPage = (p) => {
    if (p < 1) p = 1;
    if (p > totalPages) p = totalPages;
    fetchUsers(p, limit);
  };

  function openModal(user, type) {
    setSelectedUser(user);
    setMode(type);

    if (type === "edit") {
      setEditName(user.name || "");
      setEditEmail(user.email || "");
      setEditRole(user.role || "user");
      setEditDepartment(user.department || "");
    }
  }

  function closeModal() {
    setSelectedUser(null);
    setMode(null);
    setSaveError("");
    setSaveLoading(false);
  }

  // SAVE EDITS
  async function saveEdits() {
    try {
      setSaveLoading(true);

      const res = await fetch(`/api/users/${selectedUser._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editName,
          email: editEmail,
          role: editRole,
          department: editDepartment,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error);

      setUsers((prev) =>
        prev.map((u) =>
          u._id === selectedUser._id ? { ...u, ...data.user } : u
        )
      );

      closeModal();
    } catch (e) {
      setSaveError(e.message);
    } finally {
      setSaveLoading(false);
    }
  }

  // DELETE USER
  async function deleteUser() {
    try {
      const res = await fetch(`/api/users/${selectedUser._id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error);

      const updated = users.filter((u) => u._id !== selectedUser._id);
      setUsers(updated);
      closeModal();

      if (updated.length === 0 && page > 1) {
        fetchUsers(page - 1, limit);
      } else {
        fetchUsers(page, limit);
      }
    } catch (e) {
      alert(e.message);
    }
  }

  if (loading || fetchLoading)
    return <div className="text-gray-300">Loading...</div>;
  if (err) return <div className="text-red-400">{err}</div>;

  return (
    <>
      {/* TABLE */}
<UsersFilter
  onChange={({ search, department }) => {
    setSearch(search);
    setDepartment(department);
  }}
/>

      <div className="overflow-x-auto border border-neutral-800 bg-neutral-900 -mt-6">
        <table className="w-full text-left text-gray-300">
          <thead className="bg-neutral-800 text-gray-200">
            <tr>
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Department</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4">Created</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-neutral-800">
            {users.map((user) => (
              <tr key={user._id} className="hover:bg-neutral-800/60 transition">
                <td className="py-3 px-4">{user.name}</td>
                <td className="py-3 px-4">{user.email}</td>
                <td className="py-3 px-4">{user.department || "—"}</td>

                <td className="py-3 px-4">
                  <span className="px-2 py-1 text-xs bg-blue-600/20 text-blue-400 rounded-md">
                    {user.role || "user"}
                  </span>
                </td>

                <td className="py-3 px-4">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>

                <td className="py-3 px-4">
                  <div className="flex gap-2 justify-center">
                    <ViewUserButton onClick={() => openModal(user, "view")} />
                    <EditUserButton onClick={() => openModal(user, "edit")} />
                    <DeleteUserButton onClick={() => openModal(user, "delete")} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* SIMPLE CLEAN PAGINATION */}
      <div className="flex items-center justify-center mt-5 gap-2">
        <div className="text-sm text-gray-300">
          Showing {(page - 1) * limit + 1} – {Math.min(page * limit, total)} of{" "}
          {total}
        </div>

        <div className="flex items-center gap-3">

          {/* Prev */}
          <button
            onClick={() => gotoPage(page - 1)}
            disabled={page === 1}
            className="px-3 py-1 bg-neutral-800 text-gray-300 rounded disabled:opacity-40"
          >
            Prev
          </button>

          {/* 1 */}
          <button
            onClick={() => gotoPage(1)}
            className={`px-3 py-1 rounded ${
              page === 1
                ? "bg-blue-600 text-white"
                : "bg-neutral-800 text-gray-300"
            }`}
          >
            1
          </button>

          {/* ... */}
          {totalPages > 2 && <span className="text-gray-400">...</span>}

          {/* MIDDLE INPUT */}
          <input
            type="number"
            placeholder={page}
            className="w-16 px-2 py-1 bg-neutral-800 text-gray-300 border border-neutral-600 rounded text-center"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                let val = parseInt(e.target.value);
                if (!val) return;
                if (val > totalPages) val = totalPages;
                gotoPage(val);
                e.target.value = "";
              }
            }}
          />

          {/* ... */}
          {totalPages > 2 && <span className="text-gray-400">...</span>}

          {/* LAST PAGE */}
          {totalPages > 1 && (
            <button
              onClick={() => gotoPage(totalPages)}
              className={`px-3 py-1 rounded ${
                page === totalPages
                  ? "bg-blue-600 text-white"
                  : "bg-neutral-800 text-gray-300"
              }`}
            >
              {totalPages}
            </button>
          )}

          {/* Next */}
          <button
            onClick={() => gotoPage(page + 1)}
            disabled={page === totalPages}
            className="px-3 py-1 bg-neutral-800 text-gray-300 rounded disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>

      {/* MODAL */}
      <UserModal
        open={!!mode}
        onClose={closeModal}
        title={
          mode === "view"
            ? "User Details"
            : mode === "edit"
            ? "Edit User"
            : "Delete User"
        }
      >
        {mode === "view" && selectedUser && (
          <div className="space-y-2 text-gray-300">
            <p>
              <b>Name:</b> {selectedUser.name}
            </p>
            <p>
              <b>Email:</b> {selectedUser.email}
            </p>
            <p>
              <b>Department:</b> {selectedUser.department}
            </p>
            <p>
              <b>Role:</b> {selectedUser.role}
            </p>
            <p>
              <b>Created:</b>{" "}
              {new Date(selectedUser.createdAt).toDateString()}
            </p>
          </div>
        )}

        {mode === "edit" && (
          <div className="space-y-3">
            {saveError && (
              <div className="text-sm text-red-300 bg-red-900/40 p-2 rounded">
                {saveError}
              </div>
            )}

            <label className="text-sm text-gray-300">Name</label>
            <input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full px-3 py-2 bg-neutral-800 text-gray-200 border border-neutral-700 rounded"
            />

            <label className="text-sm text-gray-300">Email</label>
            <input
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
              className="w-full px-3 py-2 bg-neutral-800 text-gray-200 border border-neutral-700 rounded"
            />

            <label className="text-sm text-gray-300">Department</label>
            <input
              value={editDepartment}
              onChange={(e) => setEditDepartment(e.target.value)}
              className="w-full px-3 py-2 bg-neutral-800 text-gray-200 border border-neutral-700 rounded"
            />

            <label className="text-sm text-gray-300">Role</label>
            <select
              value={editRole}
              onChange={(e) => setEditRole(e.target.value)}
              className="w-full px-3 py-2 bg-neutral-800 text-gray-200 border border-neutral-700 rounded"
            >
              <option value="user">user</option>
              <option value="admin">admin</option>
            </select>

            <div className="flex gap-2">
              <button
                onClick={saveEdits}
                disabled={saveLoading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded disabled:opacity-50"
              >
                {saveLoading ? "Saving..." : "Save Changes"}
              </button>

              <button
                onClick={closeModal}
                className="flex-1 bg-neutral-700 hover:bg-neutral-600 text-white py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {mode === "delete" && (
          <div className="space-y-4 text-gray-300">
            <p>
              Are you sure you want to delete <b>{selectedUser?.name}</b>?
            </p>

            <div className="flex gap-2">
              <button
                onClick={deleteUser}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded"
              >
                Yes, Delete
              </button>

              <button
                onClick={closeModal}
                className="flex-1 bg-neutral-700 hover:bg-neutral-600 text-white py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </UserModal>
    </>
  );
}
