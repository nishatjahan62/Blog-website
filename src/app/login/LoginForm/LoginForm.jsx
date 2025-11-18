"use client";
import Button from "@/app/Components/Button";
import React from "react";


export default function LoginForm() {
  return (
    <div className="w-full max-w-md mx-auto bg-white shadow-lg rounded-xl p-8">
      <h2 className="text-2xl font-semibold text-center text-primary mb-6">
        Welcome Back
      </h2>

      <form className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1">Email Address</label>
          <input
            type="email"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter your password"
          />
        </div>

        <Button type="primary" className="w-full mt-4">
          Login
        </Button>
      </form>
    </div>
  );
}
