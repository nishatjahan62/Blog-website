"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname(); // current route

  // helper to check active route
  const isActive = (href) => pathname === href;

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex-1">
          <Link href="/">
            <Image
              src="/Logo.png"
              alt="Site Logo"
              width={90}
              height={50}
              className="object-contain"
            />
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex flex-1 justify-center items-center gap-8">
          <Link
            href="/"
            className={`hover:text-primary ${isActive("/") ? "text-primary font-semibold" : "text-foreground"}`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`hover:text-primary ${isActive("/about") ? "text-primary font-semibold" : "text-foreground"}`}
          >
            About
          </Link>
          <Link
            href="/blogs"
            className={`hover:text-primary ${isActive("/blogs") ? "text-primary font-semibold" : "text-foreground"}`}
          >
            All Blogs
          </Link>
        </div>

        {/* Buttons */}
        <div className="hidden md:flex flex-1 justify-end items-center gap-4">
          <Link
            href="/login"
            className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition"
          >
            Register
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-primary focus:outline-none"
          onClick={() => setOpen(!open)}
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-secondary px-6 pb-4 flex flex-col gap-4">
          <Link
            href="/"
            className={`hover:text-foreground ${isActive("/") ? "text-primary font-semibold" : "text-foreground"}`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`hover:text-foreground ${isActive("/about") ? "text-primary font-semibold" : "text-foreground"}`}
          >
            About
          </Link>
          <Link
            href="/blogs"
            className={`hover:text-foreground ${isActive("/blogs") ? "text-primary font-semibold" : "text-foreground"}`}
          >
            All Blogs
          </Link>
           <Link
            href="/PostBlog"
            className={`hover:text-foreground ${isActive("/blogs") ? "text-primary font-semibold" : "text-foreground"}`}
          >
        Post Blog
          </Link>
           <Link
            href="/ManageBlogs"
            className={`hover:text-foreground ${isActive("/blogs") ? "text-primary font-semibold" : "text-foreground"}`}
          >
           Mange Blogs
          </Link>

          <Link
            href="/login"
            className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white text-center transition"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 text-center transition"
          >
            Register
          </Link>
        </div>
      )}
    </nav>
  );
}
