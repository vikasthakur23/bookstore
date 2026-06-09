import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";

function Signup() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      fullname: data.fullname,
      email: data.email,
      password: data.password,
    };

    try {
      const res = await axios.post(
        "http://localhost:3001/user/signup",
        userInfo
      );

      if (res.data) {
        toast.success(
          "Signup successful! Please login."
        );

        reset();

        navigate("/login");
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          err.message
      );
    }
  };

  return (
    <div
      className="
        min-h-screen
        flex
        items-center
        justify-center
        px-4
        py-10
      "
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-20 right-10 w-72 h-72 bg-violet-500/10 rounded-full blur-3xl"></div>

      <div
        className="
          relative
          w-full
          max-w-md
          bg-base-100
          border
          border-base-300
          rounded-3xl
          shadow-2xl
          p-8
        "
      >
        {/* CLOSE BUTTON */}
        <Link to="/">
          <button
            className="
              btn
              btn-circle
              btn-sm
              btn-ghost
              absolute
              right-4
              top-4
            "
          >
            ✕
          </button>
        </Link>

        {/* HEADER */}
        <div className="text-center mb-8">

          <div className="text-5xl mb-4">
            📚
          </div>

          <h1
            className="
              text-3xl
              font-extrabold
            "
          >
            Create Account
          </h1>

          <p className="text-gray-500 mt-2">
            Join thousands of readers and
            start building your digital library.
          </p>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >

          {/* NAME */}
          <div>

            <label className="font-semibold block mb-2">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              className="
                input
                input-bordered
                w-full
                rounded-xl
              "
              {...register("fullname", {
                required: true,
              })}
            />

            {errors.fullname && (
              <p className="text-red-500 text-sm mt-1">
                Full name is required
              </p>
            )}

          </div>

          {/* EMAIL */}
          <div>

            <label className="font-semibold block mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="
                input
                input-bordered
                w-full
                rounded-xl
              "
              {...register("email", {
                required: true,
              })}
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                Email is required
              </p>
            )}

          </div>

          {/* PASSWORD */}
          <div>

            <label className="font-semibold block mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Create a password"
              className="
                input
                input-bordered
                w-full
                rounded-xl
              "
              {...register("password", {
                required: true,
                minLength: 6,
              })}
            />

            {errors.password?.type ===
              "required" && (
              <p className="text-red-500 text-sm mt-1">
                Password is required
              </p>
            )}

            {errors.password?.type ===
              "minLength" && (
              <p className="text-red-500 text-sm mt-1">
                Password must be at least
                6 characters
              </p>
            )}

          </div>

          {/* SECURITY BOX */}
          <div
            className="
              bg-green-50
              border
              border-green-200
              text-green-700
              p-3
              rounded-xl
              text-sm
            "
          >
            🔒 Your information is securely
            processed and protected.
          </div>

          {/* SIGNUP BUTTON */}
          <button
            type="submit"
            className="
              w-full
              py-3
              rounded-xl
              text-white
              font-bold
              bg-gradient-to-r
              from-violet-600
              to-pink-500
              hover:scale-[1.02]
              transition-all
            "
          >
            Create Account
          </button>

          {/* LOGIN LINK */}
          <div className="text-center">

            <span className="text-gray-500">
              Already have an account?
            </span>

            <Link
              to="/login"
              className="
                ml-2
                font-semibold
                text-violet-600
                hover:underline
              "
            >
              Login
            </Link>

          </div>

        </form>
      </div>
    </div>
  );
}

export default Signup;