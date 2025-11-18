"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-secondary text-primary mt-12">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* About Section */}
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

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="hover:text-foreground transition">Home</Link>
            </li>
            <li>
              <Link href="/About" className="hover:text-foreground transition">About</Link>
            </li>
            <li>
              <Link href="/Blogs" className="hover:text-foreground transition">All Blogs</Link>
            </li>
           
          </ul>
        </div>

        {/* Social / Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Connect</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-foreground transition">Twitter</a>
            <a href="#" className="hover:text-foreground transition">LinkedIn</a>
            <a href="#" className="hover:text-foreground transition">GitHub</a>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="bg-primary text-white text-center py-4 mt-4">
        &copy; {new Date().getFullYear()} MyBlog. All rights reserved.
      </div>
    </footer>
  );
}
