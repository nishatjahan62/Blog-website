// app/api/blogs/[id]/route.js
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import dbConnect, { collectionNamesObj } from "@/lib/mongodb";

export async function GET(request, { params }) {
  try {
   const p = await params;
    if (!p) notFound();
    const collection = await dbConnect(collectionNamesObj.blogsCollection);
     const blog = await collection.findOne({ _id: new ObjectId(p.id) });
    if (!blog) return NextResponse.json({ error: "Not found" });

 
    return NextResponse.json(blog);
  } catch (err) {
    console.error("GET error:", err);
    return NextResponse.json({ error: "Server error" });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    const blogsCollection = await dbConnect(collectionNamesObj.blogsCollection);

    const res = await blogsCollection.deleteOne({ _id: new ObjectId(id) });
    if (res.deletedCount === 0) return NextResponse.json({ error: "Not found" });

    return NextResponse.json({ message: "Deleted" });
  } catch (err) {
    console.error("DELETE error:", err);
    return NextResponse.json({ error: "Server error" });
  }
}
