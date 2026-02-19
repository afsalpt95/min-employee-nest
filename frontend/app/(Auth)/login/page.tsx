"use client";
import React from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { apiFetch } from "@/service/api";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

interface LoginFormData {
  email: string;
  password: string;
}

const schema = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .min(6, "Minimum 6 characters")
    .required("Password is required"),
});

const LoginPage = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  

  const formSubmit = async (FormData: LoginFormData) => {
    try {
      await apiFetch.post("/auth/login", FormData);
      toast.success("Login successfully");
      router.replace("/");
    } catch (error: any) {
      toast.error(error?.message || "Failed to login");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br  bg-background flex items-center justify-center">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Welcome back
        </h2>

        <form onSubmit={handleSubmit(formSubmit)} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Email
            </label>
            <input
              {...register("email")}
              type="email"
              name="email"
              placeholder="Enter your email"
              className={`${errors.email ? "border-red-500" : ""} w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none  transition`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Password
            </label>
            <input
              {...register("password")}
              type="password"
              name="password"
              placeholder="Enter your password"
              className={`${errors.password ? "border-red-500" : ""} w-full px-4  py-2 border border-gray-300 rounded-lg focus:outline-none  transition`}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Remember & Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-600">
              <input type="checkbox" className="accent-indigo-500" />
              Remember me
            </label>
            <a
              href="#"
              className="text-indig
            o-600 hover:underline"
            >
              Forgot password?
            </a>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center cursor-pointer bg-primary text-white py-2 rounded-lg hover:bg-hover-primary transition duration-300 shadow-md"
          >
            {isSubmitting ? <div className="loader"></div> : "Login"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Don’t have an account?{" "}
          <a href="#" className="text-primary font-medium hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
