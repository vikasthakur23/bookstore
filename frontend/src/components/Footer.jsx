import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="relative mt-24 bg-base-200 border-t border-base-300 overflow-hidden">

      {/* BACKGROUND EFFECT */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-violet-500/10 blur-3xl rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-500/10 blur-3xl rounded-full"></div>

      {/* MAIN FOOTER */}
      <div className="max-w-screen-2xl mx-auto px-6 md:px-20 py-16 relative z-10">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* BRAND */}
          <div>

            <h2
              className="
                text-4xl
                font-extrabold
                bg-gradient-to-r
                from-violet-600
                to-pink-500
                bg-clip-text
                text-transparent
              "
            >
              BookStore
            </h2>

            <p className="mt-5 text-gray-500 leading-relaxed">
              Discover premium books, educational resources,
              programming guides, novels, self-development,
              finance and career growth books in one place.
            </p>

            <div className="mt-6 flex gap-3">

              <span className="badge badge-secondary p-4">
                📚 5000+ Books
              </span>

              <span className="badge badge-success p-4">
                ⭐ 10K Readers
              </span>

            </div>

          </div>

          {/* QUICK LINKS */}
          <div>

            <h3 className="font-bold text-xl mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">

              <li>
                <Link
                  to="/"
                  className="hover:text-violet-600 transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/course"
                  className="hover:text-violet-600 transition"
                >
                  Books
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="hover:text-violet-600 transition"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-violet-600 transition"
                >
                  Contact
                </Link>
              </li>

            </ul>

          </div>

          {/* SUPPORT */}
          <div>

            <h3 className="font-bold text-xl mb-5">
              Support
            </h3>

            <ul className="space-y-3">

              <li className="hover:text-violet-600 cursor-pointer">
                Help Center
              </li>

              <li className="hover:text-violet-600 cursor-pointer">
                Privacy Policy
              </li>

              <li className="hover:text-violet-600 cursor-pointer">
                Terms & Conditions
              </li>

              <li className="hover:text-violet-600 cursor-pointer">
                FAQs
              </li>

            </ul>

          </div>

          {/* NEWSLETTER */}
          <div>

            <h3 className="font-bold text-xl mb-5">
              Newsletter
            </h3>

            <p className="text-gray-500 mb-4">
              Subscribe and get notified whenever
              new books arrive.
            </p>

            <div className="space-y-3">

              <input
                type="email"
                placeholder="Enter your email"
                className="
                  input
                  input-bordered
                  w-full
                  rounded-xl
                "
              />

              <button
                className="
                  w-full
                  py-3
                  rounded-xl
                  text-white
                  font-semibold
                  bg-gradient-to-r
                  from-violet-600
                  to-pink-500
                  hover:scale-105
                  transition-all
                "
              >
                Subscribe
              </button>

            </div>

          </div>

        </div>

        {/* CONTACT STRIP */}
        <div
          className="
            mt-16
            p-6
            rounded-3xl
            bg-base-100
            border
            shadow-md
            flex
            flex-col
            md:flex-row
            justify-between
            items-center
            gap-4
          "
        >

          <div>
            📧 support@bookstore.com
          </div>

          <div>
            📞 +91 98765 43210
          </div>

          <div>
            📍 Himachal Pradesh, India
          </div>

        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-base-300">

        <div
          className="
            max-w-screen-2xl
            mx-auto
            px-6
            md:px-20
            py-8
            flex
            flex-col
            md:flex-row
            justify-between
            items-center
            gap-5
          "
        >

          <p className="text-gray-500 text-center md:text-left">
            © {new Date().getFullYear()} BookStore.
            All Rights Reserved.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4">

            <button
              className="
                btn
                btn-circle
                btn-sm
              "
            >
              X
            </button>

            <button
              className="
                btn
                btn-circle
                btn-sm
              "
            >
              F
            </button>

            <button
              className="
                btn
                btn-circle
                btn-sm
              "
            >
              Y
            </button>

            <button
              className="
                btn
                btn-circle
                btn-sm
              "
            >
              I
            </button>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;