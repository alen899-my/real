"use client";

export default function DeleteUserButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-2 py-1 bg-red-600 hover:bg-red-700 text-white text-xs rounded-md transition"
    >
      Delete
    </button>
  );
}
