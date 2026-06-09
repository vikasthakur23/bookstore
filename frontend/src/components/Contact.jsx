import React, { useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useForm } from "react-hook-form";

function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Contact Form Data:", data);
    reset();
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      <Navbar />

      <div className="min-h-screen  flex items-center justify-center px-4 py-24">
        
        <div className="w-full max-w-5xl grid md:grid-cols-2 overflow-hidden rounded-3xl shadow-2xl bg-white dark:bg-slate-900">
          
          {/* Left Section */}
          <div className="bg-gradient-to-br from-pink-500 to-purple-600 text-white p-10 flex flex-col justify-center">
            
            <h1 className="text-4xl font-bold mb-4 leading-tight">
              Get In Touch
            </h1>

            <p className="text-lg text-gray-100 mb-8">
              Have questions about books, orders, or recommendations?
              We’re always happy to help you.
            </p>

            <div className="space-y-5">
              
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-full">
                  📧
                </div>
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-sm text-gray-200">
                    support@bookstore.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-full">
                  📞
                </div>
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-sm text-gray-200">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-full">
                  📍
                </div>
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-sm text-gray-200">
                    Haryana, India
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Section */}
          <div className="p-8 md:p-12">
            
            <h2 className="text-3xl font-bold text-center mb-2 dark:text-white">
              Contact Us
            </h2>

            <p className="text-center text-gray-500 dark:text-gray-400 mb-8">
              Fill out the form and we’ll get back to you soon.
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6"
            >
              
              {/* Name */}
              <div>
                <label className="block mb-2 text-sm font-semibold dark:text-gray-200">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-pink-500 transition"
                  {...register("name", { required: true })}
                />

                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">
                    Name is required
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block mb-2 text-sm font-semibold dark:text-gray-200">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-pink-500 transition"
                  {...register("email", { required: true })}
                />

                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    Email is required
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block mb-2 text-sm font-semibold dark:text-gray-200">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-pink-500 transition resize-none"
                  {...register("message", { required: true })}
                ></textarea>

                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">
                    Message is required
                  </p>
                )}
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-linear-to-r from-pink-500 to-purple-600 text-white py-3 rounded-xl font-semibold text-lg shadow-lg hover:scale-[1.02] hover:shadow-xl transition-all duration-300"
              >
                Send Message
              </button>

            </form>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Contact;