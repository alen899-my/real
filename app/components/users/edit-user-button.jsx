"use client";

export default function EditUserButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-2 py-1 bg-yellow-600 hover:bg-yellow-700 text-white text-xs rounded-md transition"
    >
      Edit
    </button>
  );
}
