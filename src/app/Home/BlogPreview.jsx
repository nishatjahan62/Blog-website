// components/BlogPreview.jsx
import React from "react";
import dbConnect, { collectionNamesObj } from "@/lib/mongodb";

export default async function BlogPreview() {
  const collection = await dbConnect(collectionNamesObj.blogsCollection);
  const blogs = await collection
    .find({})
    .sort({ publication_date: -1 })
    .limit(3)
    .toArray();

  const plainBlogs = blogs.map((b) => ({
    _id: b._id.toString(),
    title: b.title,
    content: b.content,
    publication_date: b.publication_date,
    category: b.category,
    author_id: b.author_id,
    author_name: b.author_name,
    author_email: b.author_email,
    author_photo: b.author_photo,
  }));

  return (
    <section className="  py-12">
      <h2 className="text-3xl font-bold text-primary mb-6 text-center">
        Blog Preview
      </h2>
      <p className="text-gray-500 text-center mb-8">
        Check out a quick preview of our latest posts
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plainBlogs.map((blog) => (
          <div
            key={blog._id}
            className="bg-white border border-secondary rounded-lg p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-300 h-full"
          >
            {/* Title */}
            <h3 className="text-lg sm:text-xl font-semibold text-primary mb-2 line-clamp-2">
              {blog.title}
            </h3>

            {/* Snippet */}
            <p className="text-gray-700 text-sm mb-4 line-clamp-2 flex-1">
              {blog.content}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between mt-4">
              <div className="text-xs text-gray-500">
                <p>{blog.author_name}</p>
                <p>{new Date(blog.publication_date).toISOString().split("T")[0]}</p>
              </div>
              <a
                href={`/blogs/${blog._id}`}
                className="text-primary font-Bold text-lg hover:underline"
              >
                Read More
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
