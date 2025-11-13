"use client";

import { useEffect, useState } from "react";
import UserModal from "./user-modal";
import ViewUserButton from "./view-user-button";
import EditUserButton from "./edit-user-button";
import DeleteUserButton from "./delete-user-button";

export default function UsersTable() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // Modal states
  const [selectedUser, setSelectedUser] = useState(null);
  const [mode, setMode] = useState(null); // "view" | "edit" | "delete"

  // Edit form state
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editRole, setEditRole] = useState("");
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("/api/users");
        const data = await res.json();

        if (!res.ok) throw new Error(data.error || "Failed to fetch users");

        setUsers(data.users);
      } catch (error) {
        setErr(error.message);
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  function openModal(user, type) {
    setSelectedUser(user);
    setMode(type);
    setSaveError("");

    if (type === "edit") {
      // hydrate edit fields
      setEditName(user.name || "");
      setEditEmail(user.email || "");
      setEditRole(user.role || "user");
    }
  }

  function closeModal() {
    setSelectedUser(null);
    setMode(null);
    setSaveError("");
    setSaveLoading(false);
  }

  async function saveEdits() {
    if (!selectedUser) return;
    setSaveLoading(true);
    setSaveError("");

    try {
      const payload = {
        name: editName,
        email: editEmail,
        role: editRole,
      };

      const res = await fetch(`/api/users/${selectedUser._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Failed to update user");
      }

      // update local state
      setUsers((prev) =>
        prev.map((u) => (u._id === selectedUser._id ? { ...u, ...data.user } : u))
      );

      closeModal();
    } catch (err) {
      setSaveError(err.message);
    } finally {
      setSaveLoading(false);
    }
  }

  async function deleteUser() {
    if (!selectedUser) return;
    try {
      const res = await fetch(`/api/users/${selectedUser._id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to delete user");
      }
      setUsers((prev) => prev.filter((u) => u._id !== selectedUser._id));
      closeModal();
    } catch (err) {
      alert(err.message);
    }
  }

  if (loading) return <div className="text-gray-300">Loading users...</div>;
  if (err) return <div className="text-red-400">{err}</div>;

  return (
    <>
      <div className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-900 shadow-lg">
        <table className="w-full text-left text-gray-300">
          <thead className="bg-neutral-800 text-gray-200">
            <tr>
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Email</th>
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

      {/* Modal */}
      <UserModal
        open={!!mode}
        onClose={closeModal}
        title={
          mode === "view" ? "User Details" : mode === "edit" ? "Edit User" : "Delete User"
        }
      >
        {/* VIEW */}
        {mode === "view" && selectedUser && (
          <div className="space-y-2 text-gray-300">
            <p><b>Name:</b> {selectedUser.name}</p>
            <p><b>Email:</b> {selectedUser.email}</p>
            <p><b>Role:</b> {selectedUser.role}</p>
            <p><b>Created:</b> {new Date(selectedUser.createdAt).toDateString()}</p>
          </div>
        )}

        {/* EDIT */}
        {mode === "edit" && selectedUser && (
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
              className="w-full px-3 py-2 bg-neutral-800 border border-neutral-700 rounded text-gray-200"
            />

            <label className="text-sm text-gray-300">Email</label>
            <input
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
              className="w-full px-3 py-2 bg-neutral-800 border border-neutral-700 rounded text-gray-200"
            />

            <label className="text-sm text-gray-300">Role</label>
            <select
              value={editRole}
              onChange={(e) => setEditRole(e.target.value)}
              className="w-full px-3 py-2 bg-neutral-800 border border-neutral-700 rounded text-gray-200"
            >
              <option value="user">user</option>
              <option value="admin">admin</option>
            </select>

            <div className="flex gap-2">
              <button
                onClick={saveEdits}
                disabled={saveLoading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded text-white disabled:opacity-50"
              >
                {saveLoading ? "Saving..." : "Save Changes"}
              </button>
              <button
                onClick={closeModal}
                className="flex-1 bg-neutral-700 hover:bg-neutral-600 py-2 rounded text-white"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* DELETE */}
        {mode === "delete" && selectedUser && (
          <div className="space-y-4 text-gray-300">
            <p>Are you sure you want to delete <b>{selectedUser.name}</b>?</p>
            <div className="flex gap-2">
              <button
                onClick={deleteUser}
                className="flex-1 bg-red-600 hover:bg-red-700 py-2 rounded text-white"
              >
                Yes, Delete
              </button>
              <button
                onClick={closeModal}
                className="flex-1 bg-neutral-700 hover:bg-neutral-600 py-2 rounded text-white"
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
