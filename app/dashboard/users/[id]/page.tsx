import connect from "@/lib/mongodb";
import User from "@/models/User";

export default async function UserDetails(props) {
  const { id } = await props.params;                 // ✅ FIXED
  const isEditing = (await props.searchParams)?.edit === "true";

  await connect();
  const user = await User.findById(id).select("-password");

  if (!user)
    return <div className="text-red-400">User not found.</div>;

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 shadow-lg text-gray-200">
      <h2 className="text-2xl font-semibold mb-4">
        {isEditing ? "Edit User" : "User Details"}
      </h2>

      <p><strong>Name:</strong> {user.name}</p>
      <p className="mt-1"><strong>Email:</strong> {user.email}</p>
      <p className="mt-1"><strong>Role:</strong> {user.role}</p>
      <p className="mt-1"><strong>Created:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
    </div>
  );
}
