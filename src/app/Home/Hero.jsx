"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "../Components/Button";

const banners = [
  "/Banners/B1.jpg",
  "/Banners/B2.jpg",
  "/Banners/B3.jpg",
  "/Banners/B4.jpg",
  "/Banners/B5.jpg",
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden mt-24">
      {banners.map((banner, index) => (
        <div
          key={index}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <Image
            src={banner}
            alt={`Banner ${index + 1}`}
            fill
            className="object-cover"
          />

          {/* Text overlay for all images */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 text-white text-center">
            <h1 className="text-3xl text-primary md:text-5xl font-bold mb-4">
              Welcome to MyBlog
            </h1>
            <p className="text-lg md:text-2xl mb-6">
              Read, Learn, and Explore Amazing Stories
            </p>
            <Link href="/blogs">
              <Button> View All Blogs</Button>
            </Link>
          </div>
        </div>
      ))}
    </section>
  );
}
