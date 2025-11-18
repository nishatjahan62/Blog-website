"use client";
import React from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import Button from "@/app/Components/Button";

export default function LoginForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const router = useRouter();

  async function onSubmit(data) {
    try {
      const res = await fetch("/api/Authentication/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const body = await res.json();

      if (!res.ok) {
        Swal.fire({
          icon: "error",
          title: "Login Failed",
          text: body?.message || "Something went wrong",
          confirmButtonColor: "#EF4444",
        });
        return;
      }

      // Set login state in localStorage
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", body.name);

      // Dispatch a custom event to update navbar
      window.dispatchEvent(new Event("login"));

      Swal.fire({
        icon: "success",
        title: "Welcome!",
        text: `Hello, ${body.name}`,
        confirmButtonColor: "#10B981",
      });

      router.push("/"); // redirect to home
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Network Error",
        text: "Please try again",
        confirmButtonColor: "#EF4444",
      });
    }
  }

  return (
    <div className="w-full max-w-md mx-auto bg-white shadow-lg rounded-xl p-8">
      <h2 className="text-2xl font-semibold text-center text-primary mb-6">
        Welcome Back
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div>
          <label className="block text-sm font-medium mb-1">Email Address</label>
          <input
            {...register("email", { 
              required: "Email is required",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" }
            })}
            type="email"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter your email"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            {...register("password", { required: "Password is required", minLength: 6 })}
            type="password"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter your password"
          />
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
        </div>

        <Button type="primary" className="w-full mt-4" disabled={isSubmitting}>
          {isSubmitting ? "Logging in..." : "Login"}
        </Button>
      </form>
    </div>
  );
}
