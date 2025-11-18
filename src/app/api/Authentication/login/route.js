import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect, { collectionNamesObj } from "@/lib/mongodb";


export async function POST(req) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    const usersCollection = await dbConnect(collectionNamesObj.usersCollection);

    // Find user by email
    const user = await usersCollection.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ message: "Incorrect password" }, { status: 401 });
    }

    // Success: return user name only
    return NextResponse.json({ message: "Login successful", name: user.name }, { status: 200 });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
