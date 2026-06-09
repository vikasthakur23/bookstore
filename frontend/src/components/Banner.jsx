import React from "react";
import { Link } from "react-router-dom";
import BannerImg from "../assets/images/Banner.jpg";
import { useAuth } from "../context/AuthProvider";

function Banner() {
  const { authUser } = useAuth();

  return (
    <section className="relative max-w-screen-2xl mx-auto px-4 md:px-20 pt-24 md:pt-32 overflow-hidden">

      {/* BACKGROUND BLOBS */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl"></div>

      <div className="absolute right-0 top-40 w-80 h-80 bg-violet-500/20 rounded-full blur-3xl"></div>

      <div className="flex flex-col-reverse md:flex-row items-center gap-12">

        {/* LEFT */}
        <div className="w-full md:w-1/2">

          {/* BADGE */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100 text-pink-600 font-semibold text-sm mb-6 shadow-sm">
            🔥 Trending Book Collection
          </div>

          {/* TITLE */}
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">

            Discover Amazing

            <span className="block bg-gradient-to-r from-violet-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              Books & Knowledge
            </span>

          </h1>

          {/* DESC */}
          <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">

            Explore premium books, free resources,
            programming guides, self-development books,
            finance knowledge and much more.

          </p>

          {/* STATS */}
          <div className="flex flex-wrap gap-8 mt-10">

            <div>
              <h3 className="text-3xl font-bold text-violet-600">
                5000+
              </h3>
              <p className="text-sm text-gray-500">
                Books Available
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-pink-500">
                10K+
              </h3>
              <p className="text-sm text-gray-500">
                Happy Readers
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-purple-600">
                300+
              </h3>
              <p className="text-sm text-gray-500">
                Free Resources
              </p>
            </div>

          </div>

          {/* CTA */}
          <div className="flex flex-wrap gap-4 mt-10">

            {authUser ? (

              <Link
                to="/course"
                className="
                  px-8
                  py-3
                  rounded-xl
                  text-white
                  font-semibold
                  bg-gradient-to-r
                  from-violet-600
                  to-pink-500
                  shadow-lg
                  hover:scale-105
                  transition-all
                "
              >
                📚 Explore Books
              </Link>

            ) : (

              <Link
                to="/signup"
                className="
                  px-8
                  py-3
                  rounded-xl
                  text-white
                  font-semibold
                  bg-gradient-to-r
                  from-violet-600
                  to-pink-500
                  shadow-lg
                  hover:scale-105
                  transition-all
                "
              >
                🚀 Get Started Free
              </Link>

            )}

            <Link
              to="/about"
              className="
                px-8
                py-3
                rounded-xl
                border
                border-base-300
                hover:bg-base-200
                transition-all
              "
            >
              Learn More
            </Link>

          </div>

          {/* FEATURE BOXES */}
          <div className="flex flex-wrap gap-4 mt-10">

            <div className="badge badge-success p-4">
              📖 Free Books
            </div>

            <div className="badge badge-secondary p-4">
              ⚡ Fast Access
            </div>

            <div className="badge badge-info p-4">
              🎓 Learning Focused
            </div>

          </div>

        </div>

        {/* RIGHT */}
        <div className="w-full md:w-1/2 flex justify-center">

          <div className="relative">

            {/* FLOATING BADGES */}
            <div className="absolute -top-6 -left-6 bg-white shadow-xl rounded-2xl px-4 py-3 font-semibold">
              ⭐ Best Seller
            </div>

            <div className="absolute -bottom-6 -right-6 bg-white shadow-xl rounded-2xl px-4 py-3 font-semibold">
              ❤️ 10K+ Readers
            </div>

            {/* IMAGE */}
            <img
              src={BannerImg}
              alt="BookStore Banner"
              className="
                max-w-lg
                rounded-3xl
                shadow-2xl
                hover:scale-105
                transition-all
                duration-700
              "
            />

          </div>

        </div>

      </div>
    </section>
  );
}

export default Banner;