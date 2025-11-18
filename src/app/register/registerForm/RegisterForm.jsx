"use client";

import React from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import Button from "@/app/Components/Button";

export default function RegisterForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const router = useRouter();

  async function onSubmit(data) {
    try {
      const res = await fetch("/api/Authentication/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const contentType = res.headers.get("content-type") || "";
      let body = contentType.includes("application/json") ? await res.json() : { text: await res.text() };

      if (!res.ok) {
        Swal.fire({
          icon: "error",
          title: "Registration Failed",
          text: body?.message || "Something went wrong.",
        });
        return;
      }

      
      // Save  login state
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", data.name);

      Swal.fire({
        icon: "success",
        title: "Account Created!",
        text: "Redirecting to home...",
        timer: 1500,
        showConfirmButton: false,
      }).then(() => router.push("/"));

    } catch (error) {
      console.error("Network error:", error);
      Swal.fire({ icon: "error", title: "Network Error", text: "Please try again." });
    }
  }

  return (
    <div className="w-full max-w-md mx-auto bg-white shadow-lg rounded-xl p-8">
      <h2 className="text-2xl font-semibold text-center text-primary mb-6">
        Create an Account
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input {...register("name", { required: true })} type="text" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Enter your full name"/>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email Address</label>
          <input {...register("email", { required: true })} type="email" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Enter your email"/>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input {...register("password", { required: true, minLength: 6 })} type="password" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Create a password"/>
        </div>
        <Button type="primary" className="w-full mt-4" disabled={isSubmitting}>
          {isSubmitting ? "Registering..." : "Register"}
        </Button>
      </form>
    </div>
  );
}
