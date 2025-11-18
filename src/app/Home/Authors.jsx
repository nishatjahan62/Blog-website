import React from "react";
import dbConnect, { collectionNamesObj } from "@/lib/mongodb";
import Image from "next/image";

async function getAuthors() {
  const collection = await dbConnect(collectionNamesObj.authorsCollection);
  const authors = await collection.find({}).limit(6).toArray();

  return authors.map((author) => ({
    ...author,
    _id: author._id.toString(),
  }));
}

export default async function Authors() {
  const authors = await getAuthors();

  return (
    <div className=" py-10  ">
     <h2 className="text-3xl font-bold text-primary text-center mb-2">Meet Our Authors</h2>
<p className="text-center text-gray-500 mb-10">
  Learn more about the talented minds behind our blog.
</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {authors.map((author) => (
          <div
            key={author._id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition relative"
          >
            {/* Top background */}
            <div className="h-32 bg-secondary relative">
              <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 w-24 h-24 rounded-full border-4 border-white overflow-hidden shadow-lg">
                <Image
                  src={author.author_photo}
                  alt={author.author_name}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Author Info */}
            <div className="mt-16 text-center px-6 pb-6">
              <h3 className="text-lg font-semibold">{author.author_name}</h3>
              <p className="text-sm text-gray-500">{author.author_email}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
