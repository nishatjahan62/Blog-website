"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("isLoggedIn") === "true";
    }
    return false;
  });
  const [userName, setUserName] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("userName") || "";
    }
    return "";
  });

  useEffect(() => {
    function handleLogin() {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
      setUserName(localStorage.getItem("userName") || "");
    }
    window.addEventListener("login", handleLogin);
    return () => window.removeEventListener("login", handleLogin);
  }, []);

  const handleLogout = () => {
    Swal.fire({
      icon: "question",
      title: "Are you sure?",
      text: "Do you want to logout?",
      showCancelButton: true,
      confirmButtonColor: "#EF4444",
      cancelButtonColor: "#10B981",
      confirmButtonText: "Logout",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("userName");
        setIsLoggedIn(false);
        setUserName("");
        Swal.fire({
          icon: "success",
          title: "Logged Out",
          text: "You have been logged out successfully!",
          timer: 1500,
          showConfirmButton: false,
        });
        router.push("/");
      }
    });
  };

  const isActive = (href) => pathname === href;

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div>
          <Link href="/">
            <Image
              src="/Logo.png"
              alt="Site Logo"
              width={70}
              height={30}
              className="object-contain"
            />
          </Link>
        </div>

        {/* Middle Links (only take as much space as needed) */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className={`hover:text-primary ${isActive("/") ? "text-primary font-semibold" : "text-foreground"}`}>Home</Link>
          <Link href="/about" className={`hover:text-primary ${isActive("/about") ? "text-primary font-semibold" : "text-foreground"}`}>About</Link>
          <Link href="/blogs" className={`hover:text-primary ${isActive("/blogs") ? "text-primary font-semibold" : "text-foreground"}`}>All Blogs</Link>

          {isLoggedIn && (
            <>
              <Link href="/PostBlog" className={`hover:text-primary ${isActive("/PostBlog") ? "text-primary font-semibold" : "text-foreground"}`}>Post Blog</Link>
              <Link href="/ManageBlogs" className={`hover:text-primary ${isActive("/ManageBlogs") ? "text-primary font-semibold" : "text-foreground"}`}>Manage Blogs</Link>
            </>
          )}
        </div>

        {/* Right Buttons */}
        <div className="hidden md:flex items-center gap-4">
          {!isLoggedIn ? (
            <>
              <Link href="/login" className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition">Login</Link>
              <Link href="/register" className="px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition">Register</Link>
            </>
          ) : (
            <>
              <span className="px-4 py-2 text-primary font-semibold">Hello, {userName}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:opacity-90 transition"
              >
                Logout
              </button>
            </>
          )}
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
          <Link href="/" className={`hover:text-foreground ${isActive("/") ? "text-primary font-semibold" : "text-foreground"}`}>Home</Link>
          <Link href="/about" className={`hover:text-foreground ${isActive("/about") ? "text-primary font-semibold" : "text-foreground"}`}>About</Link>
          <Link href="/blogs" className={`hover:text-foreground ${isActive("/blogs") ? "text-primary font-semibold" : "text-foreground"}`}>All Blogs</Link>

          {isLoggedIn && (
            <>
              <Link href="/PostBlog" className={`hover:text-foreground ${isActive("/PostBlog") ? "text-primary font-semibold" : "text-foreground"}`}>Post Blog</Link>
              <Link href="/ManageBlogs" className={`hover:text-foreground ${isActive("/ManageBlogs") ? "text-primary font-semibold" : "text-foreground"}`}>Manage Blogs</Link>
            </>
          )}

          {!isLoggedIn ? (
            <>
              <Link href="/login" className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white text-center transition">Login</Link>
              <Link href="/register" className="px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 text-center transition">Register</Link>
            </>
          ) : (
            <>
              <span className="px-4 py-2 text-primary font-semibold text-center">Hello, {userName.split(0)}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:opacity-90 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
