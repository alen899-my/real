"use client";

import React from "react";
import SignupForm from "../SignupForm";

const AddNewUser = () => {
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/signup";
    } else {
      setOpen(true);
    }
  };

  return (
    <>
      <div className="flex flex-row justify-between items-center p-3">
        <h2 className="text-2xl font-semibold text-gray-100">
          Manage All The Users
        </h2>

        <button
          onClick={handleClick}
          className=" px-4 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded text-sm"
        >
          Add New User
        </button>
      </div>

      {open && (
        <SignupForm asPopup={true} closePopup={() => setOpen(false)} />
      )}
    </>
  );
};

export default AddNewUser;
