"use client";

export default function ViewUserButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-2 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-md transition"
    >
      View
    </button>
  );
}
