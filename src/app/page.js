
import React from "react";
import Hero from "./Home/Hero";
import FeaturedBlogs from "./Home/FeaturedBlogs";
import BlogPreview from "./Home/BlogPreview";

import Authors from "./Home/Authors";


export default function Home() {
  return (
    <main>
    <Hero></Hero>

<div className="mx-4 lg:mx-12"> <FeaturedBlogs></FeaturedBlogs>
  <BlogPreview></BlogPreview>
  <Authors></Authors></div>
    </main>
  );
}
