import React, { useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthProvider";

function Login() {
  const { storeToken } = useAuth();

  const dialogRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      email: data.email,
      password: data.password,
    };

    try {
      const res = await axios.post(
        "http://localhost:3001/user/login",
        userInfo
      );

      if (res.data) {
        storeToken(res.data.token);

        toast.success("Login successful");

        dialogRef.current.close();

        const from =
          location.state?.from?.pathname || "/";

        navigate(from, {
          replace: true,
        });
      }
    } catch (err) {
      toast.error(
        "Error: " +
          (err.response?.data?.message ||
            err.message)
      );
    }

    reset();
  };

  useEffect(() => {
    if (location.pathname === "/login") {
      dialogRef.current?.showModal();
    }
  }, [location.pathname]);

  return (
    <dialog
      id="my_modal_3"
      className="modal"
      ref={dialogRef}
    >
      <div
        className="
          modal-box
          max-w-md
          rounded-3xl
          border
          border-base-300
          shadow-2xl
          p-8
        "
      >

        {/* CLOSE BUTTON */}
        <button
          onClick={() => {
            dialogRef.current.close();
            navigate("/");
          }}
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

        {/* HEADER */}
        <div className="text-center mb-8">

          <div className="text-5xl mb-4">
            📚
          </div>

          <h2
            className="
              text-3xl
              font-extrabold
            "
          >
            Welcome Back
          </h2>

          <p className="text-gray-500 mt-2">
            Sign in to continue your reading journey
          </p>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >

          {/* EMAIL */}
          <div>

            <label className="font-semibold mb-2 block">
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

            <label className="font-semibold mb-2 block">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="
                input
                input-bordered
                w-full
                rounded-xl
              "
              {...register("password", {
                required: true,
              })}
            />

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                Password is required
              </p>
            )}

          </div>

          {/* DEMO SECURITY BOX */}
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
            🔒 Secure Authentication Enabled
          </div>

          {/* LOGIN BUTTON */}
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
            Login
          </button>

          {/* SIGNUP LINK */}
          <div className="text-center">

            <span className="text-gray-500">
              Don't have an account?
            </span>

            <Link
              to="/signup"
              className="
                ml-2
                font-semibold
                text-violet-600
                hover:underline
              "
            >
              Create Account
            </Link>

          </div>

        </form>
      </div>
    </dialog>
  );
}

export default Login;