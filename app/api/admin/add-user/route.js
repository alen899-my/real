import connect from "../../../../lib/mongodb";
import User from "../../../../models/User";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, department, phone, password, confirmPassword } = body;

    if (!name || !email || !department || !phone || !password || !confirmPassword) {
      return Response.json({ error: "All fields are required" }, { status: 400 });
    }

    if (password !== confirmPassword) {
      return Response.json({ error: "Passwords do not match" }, { status: 400 });
    }

    await connect();

    const existing = await User.findOne({ email });
    if (existing) {
      return Response.json({ error: "Email already in use" }, { status: 409 });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      department,
      phone,
      password: hashed,
    });

    return Response.json(
      {
        message: "User created successfully",
        user: {
          id: user._id,
          name,
          email,
          department,
          phone,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("ADD USER API ERROR:", err);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
