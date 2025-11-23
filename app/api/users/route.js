// /app/api/users/route.js
import connect from "@/lib/mongodb";
import User from "@/models/User";

export async function GET(req) {
  try {
    await connect();

    const url = new URL(req.url);
    const page = Math.max(1, parseInt(url.searchParams.get("page") || "1"));
    const limit = Math.max(1, parseInt(url.searchParams.get("limit") || "10"));

    const search = url.searchParams.get("search") || "";
    const department = url.searchParams.get("department") || "";

    const skip = (page - 1) * limit;

    // BUILD QUERY OBJECT
    const query = {};

    // search by name OR email
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    // department filter
    if (department) {
      query.department = department;
    }

    const total = await User.countDocuments(query);

    const users = await User.find(query)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalPages = Math.ceil(total / limit);

    return Response.json(
      {
        users,
        meta: { total, page, limit, totalPages },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/users error:", error);
    return Response.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}
