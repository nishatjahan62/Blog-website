import React from "react";
import BlogCard from "../Components/BlogCard";

export default async function Blogs() {
  let blogs = [];

  try {
    // Using  URL for server-side fetch
    const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/blogs`, {
      next: { revalidate: 60 },
    });
    const result = await res.json();

    if (result.success && Array.isArray(result.data)) {
      blogs = result.data.map(blog => ({ ...blog, _id: blog._id.toString() }));
    }
  } catch (err) {
    console.error("Failed to fetch blogs:", err);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 mt-10 lg:mt-20">
      <h1 className="text-4xl font-bold text-center text-primary mb-12">All Blogs</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map(blog => (
          <BlogCard key={blog._id} blog={blog} />
        ))}
      </div>
    </div>
  );
}
