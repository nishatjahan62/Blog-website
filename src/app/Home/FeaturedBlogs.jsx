// FeaturedBlogs.jsx (Server Component)
import dbConnect, { collectionNamesObj } from "@/lib/mongodb";
import FeaturesSlider from "./FeaturesSlider";
export default async function FeaturedBlogs() {
  const collection = await dbConnect(collectionNamesObj.blogsCollection);
  const blogs = await collection
    .find({})
    .sort({ publication_date: -1 })
    .limit(6)
    .toArray();

  // Convert MongoDB documents to plain objects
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
    featured_image: b.featured_image || null,
  }));

  return (
    <section className=" mx-auto  py-12">
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-center">
        Featured Blogs
      </h2>

      {/* Optional description */}
      <p className="text-gray-500 text-center mb-6">
        Check out the latest posts from our blog
      </p>

      {/* Slider */}
      <FeaturesSlider blogs={plainBlogs} />
    </section>
  );
}
