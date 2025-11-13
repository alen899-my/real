import connect from "../../../../lib/mongodb";
import User from "../../../../models/User";

export async function GET(req, context) {
  try {
    const { id } = await context.params;  // FIX
    await connect();

    const user = await User.findById(id).select("-password");
    if (!user)
      return Response.json({ error: "User not found" }, { status: 404 });

    return Response.json({ user });
  } catch (error) {
    return Response.json({ error: "Failed to fetch user" }, { status: 500 });
  }
}

export async function PUT(req, context) {
  try {
    const { id } = await context.params;
    await connect();
    const body = await req.json();

    const updated = await User.findByIdAndUpdate(id, body, { new: true }).select("-password");
    if (!updated) return Response.json({ error: "User not found" }, { status: 404 });

    return Response.json({ user: updated });
  } catch (error) {
    console.error("PUT /api/users/[id] error:", error);
    return Response.json({ error: "Failed to update user" }, { status: 500 });
  }
}

export async function DELETE(req, context) {
  try {
    const { id } = await context.params;   // FIX

    await connect();

    const deleted = await User.findByIdAndDelete(id);

    if (!deleted)
      return Response.json({ error: "User not found" }, { status: 404 });

    return Response.json({ message: "User deleted successfully" });
  } catch (error) {
    return Response.json({ error: "Failed to delete user" }, { status: 500 });
  }
}
