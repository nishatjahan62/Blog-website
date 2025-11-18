import React from "react";
import Image from "next/image";
import Button from "./Button";

export default function BlogCard({ blog }) {
  const formattedDate = new Date(blog.publication_date).toISOString().split("T")[0];

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col border border-secondary hover:border-2 hover:border-secondary h-full min-h-[300px]">
      
      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h2 className="text-lg lg:text-xl font-semibold text-primary mb-2 line-clamp-2">
    {blog.title}
  </h2>
  <p className="text-xs text-gray-500 mb-4">{formattedDate} | {blog.category}</p>

  {/* This gives you ~1.5 lines with clean ellipsis */}
  <p className="text-gray-700 mb-6 text-sm leading-snug line-clamp-2 mt-auto">
    {blog.content}
  </p>
        {/* Footer */}
        <div className="mt-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* Author Avatar */}
            <div className="w-12 h-12 relative rounded-full overflow-hidden border border-secondary">
              <Image
                src={blog.author_photo}
                alt={blog.author_name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">{blog.author_name}</p>
              <p className="text-xs text-gray-500"></p>
            </div>
          </div>

          <Button href={`/blogs/${blog._id}`} className="px-4 py-2 text-sm">
            Show Details
          </Button>
        </div>
      </div>
    </div>
  );
}
