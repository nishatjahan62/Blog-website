import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ObjectId } from "mongodb";
import dbConnect, { collectionNamesObj } from "@/lib/mongodb";

export default async function BlogDetails({ params }) {
  const p = await params;

  if (!p) notFound();

  const collection = await dbConnect(collectionNamesObj.blogsCollection);

  const blog = await collection.findOne({ _id: new ObjectId(p.id) });

  if (!blog) notFound();

  // Safe date formatting on server only
  const pubDate = blog.publication_date
    ? new Date(blog.publication_date).toISOString().split("T")[0]
    : "Unknown";

  return (
  <main className="min-h-screen  py-12 mt-8 lg:mt-20">
  <div className="max-w-3xl mx-auto px-4">
    
    {/* Back Button */}
  
    <article className="bg-white rounded-3xl shadow-lg border border-secondary/40 overflow-hidden">
      
      {/* Hero Image */}
      {blog.featured_image && (
        <div className="relative w-full h-72 md:h-96">
          <Image
            src={blog.featured_image}
            alt={blog.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linier-to-t from-black/50 to-transparent" />
        </div>
      )}

      <div className="p-8 md:p-10">
        
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4 leading-snug">
          {blog.title}
        </h1>

        {/* Author + Category */}
        <div className="flex items-center justify-between mb-8">
          
          {/* Author Section */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full overflow-hidden border border-secondary shadow">
              <Image
                src={blog.author_photo}
                alt={blog.author_name}
                width={56}
                height={56}
                className="object-cover"
              />
            </div>

            <div>
              <p className="text-primary font-semibold">{blog.author_name}</p>
              <p className="text-gray-500 text-xs">
                {blog.author_email} • {pubDate}
              </p>
            </div>
          </div>

          {/* Category Badge */}
          {blog.category && (
            <span className="px-4 py-1 text-sm rounded-full border  border-secondary text-primary font-bold">
              {blog.category}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="text-gray-700 leading-relaxed text-lg mb-10">
          <p>{blog.content}</p>
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-secondary/30 flex items-center justify-between">
       
          <p className="text-xs text-gray-500">Published on {pubDate}</p>
        </div>
      </div>
    </article>
  </div>
</main>

  );
}
