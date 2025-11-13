import connect from "../../../lib/mongodb";
import User from "../../../models/User";

export async function GET() {
  try {
    await connect();
    const users = await User.find().select("-password");
    return Response.json({ users });
  } catch (error) {
    return Response.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}
