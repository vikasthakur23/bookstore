import React from "react";
import { Link } from "react-router-dom";

import Navbar from "./Navbar";
import Footer from "./Footer";

import { useAuth } from "../context/AuthProvider";

function Library() {
  const { purchasedBooks } = useAuth();

  return (
    <>
      <Navbar />

      <div className="min-h-screen max-w-screen-2xl mx-auto px-4 md:px-20 pt-32 pb-16">

        {/* HEADER */}
        <div className="text-center mb-12">

          <div
            className="
              inline-block
              px-4
              py-2
              rounded-full
              bg-violet-100
              text-violet-600
              font-semibold
              mb-4
            "
          >
            📚 My Library
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold">
            Purchased Books
          </h1>

          <p className="mt-4 text-gray-500">
            Access all books you have purchased.
          </p>

        </div>

        {/* EMPTY LIBRARY */}
        {purchasedBooks.length === 0 ? (

          <div className="text-center py-20">

            <div className="text-8xl mb-6">
              📚
            </div>

            <h2 className="text-3xl font-bold">
              No Books Purchased Yet
            </h2>

            <p className="mt-3 text-gray-500">
              Purchase books to build your personal library.
            </p>

            <Link
              to="/course"
              className="
                inline-block
                mt-8
                px-8
                py-3
                rounded-xl
                text-white
                font-semibold
                bg-gradient-to-r
                from-violet-600
                to-pink-500
              "
            >
              Browse Books
            </Link>

          </div>

        ) : (

          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              lg:grid-cols-3
              gap-6
            "
          >

            {purchasedBooks.map((book) => (

              <div
                key={book.id}
                className="
                  bg-base-100
                  rounded-3xl
                  overflow-hidden
                  border
                  shadow-md
                  hover:shadow-xl
                  hover:-translate-y-2
                  transition-all
                "
              >

                <img
                  src={book.image}
                  alt={book.name}
                  className="
                    w-full
                    h-72
                    object-cover
                  "
                />

                <div className="p-5">

                  <div className="badge badge-secondary mb-3">
                    {book.category}
                  </div>

                  <h2 className="text-xl font-bold">
                    {book.name}
                  </h2>

                  <p className="text-gray-500 mt-2">
                    {book.title}
                  </p>

                  <h3
                    className="
                      mt-4
                      text-2xl
                      font-bold
                      text-violet-600
                    "
                  >
                    ₹{book.price}
                  </h3>

                  <div className="flex flex-col gap-3 mt-5">

                    <Link
                      to={`/book/${book.id}`}
                      className="
                        text-center
                        py-3
                        rounded-xl
                        border
                        border-violet-500
                        text-violet-600
                        font-semibold
                        hover:bg-violet-500
                        hover:text-white
                        transition-all
                      "
                    >
                      View Details
                    </Link>

                    {book.free && (
                      <Link
                        to={`/read/${book.id}`}
                        className="
                          text-center
                          py-3
                          rounded-xl
                          text-white
                          font-semibold
                          bg-gradient-to-r
                          from-emerald-500
                          to-green-600
                        "
                      >
                        📖 Read Book
                      </Link>
                    )}

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

      <Footer />
    </>
  );
}

export default Library;