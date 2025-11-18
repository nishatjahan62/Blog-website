// app/api/register/route.js
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect, { collectionNamesObj } from "@/lib/mongodb";


export async function GET() {
  return NextResponse.json({ message: "Register endpoint alive. Use POST to register." }, { status: 200 });
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, password } = body;
    if (!name || !email || !password) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    const users = await dbConnect(collectionNamesObj.usersCollection);
    const existing = await users.findOne({ email: email.toLowerCase().trim() });
    if (existing) return NextResponse.json({ message: "Email already registered" }, { status: 409 });

    const hashed = await bcrypt.hash(password, 10);
    const result = await users.insertOne({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashed,
      createdAt: new Date(),
    });

    return NextResponse.json({ message: "User registered", userId: result.insertedId }, { status: 201 });
  } catch (err) {
    console.error("Register error:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
