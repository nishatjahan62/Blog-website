import React from "react";

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16 mt-10 lg:mt-20">
      {/* Heading */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4 relative inline-block">
          About Our Blog
        </h1>
        <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto">
          Discover the story behind our blog and the people creating insightful content for you.
        </p>
      </div>

      {/* Sections */}
      <div className="flex flex-col gap-10">
        {/* Mission */}
        <div className="bg-gray-50 rounded-xl shadow-lg p-6 md:p-10 hover:shadow-2xl transition">
          <h2 className="text-2xl md:text-3xl font-semibold text-primary mb-4">
            Our Mission
          </h2>
          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            Our blog is dedicated to providing high-quality articles on web development, tech trends, and practical tutorials. 
            We aim to make learning coding and modern web technologies accessible and enjoyable for everyone.
          </p>
        </div>

        {/* Story */}
        <div className="bg-gray-50 rounded-xl shadow-lg p-6 md:p-10 hover:shadow-2xl transition">
          <h2 className="text-2xl md:text-3xl font-semibold text-primary mb-4">
            Our Story
          </h2>
          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            Founded by passionate developers, our blog started as a small personal project and quickly grew into a community for learners and professionals alike. 
            Every post is written with care and aimed at helping readers grow their skills.
          </p>
        </div>

        {/* Team */}
        <div className="bg-gray-50 rounded-xl shadow-lg p-6 md:p-10 hover:shadow-2xl transition">
          <h2 className="text-2xl md:text-3xl font-semibold text-primary mb-4">
            Meet the Team
          </h2>
          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            Our team consists of experienced web developers, writers, and tech enthusiasts who love sharing their knowledge and insights. 
            We believe in the power of community and learning together.
          </p>
        </div>
      </div>
    </div>
  );
}
