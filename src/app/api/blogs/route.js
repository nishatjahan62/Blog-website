import dbConnect, { collectionNamesObj } from "@/lib/mongodb";
import { NextResponse } from "next/server";


export async function GET(request, { params }) {
  try {
    const { id } = params;
    if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

    const blogsCollection = await dbConnect(collectionNamesObj.blogsCollection);
    const blog = await blogsCollection.findOne({ _id: new ObjectId(id) });
    if (!blog) return NextResponse.json({ error: "Not found" }, { status: 404 });

    blog._id = blog._id.toString();
    return NextResponse.json(blog, { status: 200 });
  } catch (err) {
    console.error("GET error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}


export async function POST(request) {
  try {
    const body = await request.json();

    //  validation
    const required = ["title", "content", "author_id", "author_name"];
    for (const field of required) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    const blogsCollection = await dbConnect(collectionNamesObj.blogsCollection);

    // Add timestamps
    const newBlog = {
      title: body.title,
      content: body.content,
      author_id: body.author_id,
      author_name: body.author_name,
      author_email: body.author_email || null,
      author_photo: body.author_photo || null,
      publication_date: body.publication_date ? new Date(body.publication_date) : new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await blogsCollection.insertOne(newBlog);

    // Return created document id
    return NextResponse.json(
      { success: true, data: { ...newBlog, _id: result.insertedId.toString() } },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/blogs error:", err);
    return NextResponse.json({ success: false, error: "Failed to create blog" }, { status: 500 });
  }
}
