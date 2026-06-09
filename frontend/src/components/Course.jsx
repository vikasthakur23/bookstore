import React, { useEffect, useState } from "react";
import Cards from "./Cards";
import { Link, Navigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthProvider";

function Course() {
  const { authUser, loading } = useAuth();

  const [book, setBook] = useState([]);
  const [search, setSearch] = useState("");
  const [pageLoading, setPageLoading] =
    useState(true);

  // WAIT FOR AUTH CHECK
  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  // NOT LOGGED IN → REDIRECT
  if (!authUser) {
    return <Navigate to="/login" replace />;
  }

  useEffect(() => {
    const getBook = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3001/book/"
        );

        setBook(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setPageLoading(false);
      }
    };

    getBook();
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const filteredBooks = book.filter((item) =>
    item.name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="max-w-screen-2xl mx-auto px-4 md:px-20">

      {/* HERO SECTION */}
      <div className="mt-12 md:mt-20 text-center">

        <div
          className="
            inline-block
            px-4
            py-2
            rounded-full
            bg-violet-100
            text-violet-600
            font-semibold
            mb-6
          "
        >
          📚 Explore Collection
        </div>

        <h1
          className="
            text-4xl
            md:text-6xl
            font-extrabold
            leading-tight
          "
        >
          Discover Your Next

          <span
            className="
              block
              bg-gradient-to-r
              from-violet-600
              via-purple-600
              to-pink-500
              bg-clip-text
              text-transparent
            "
          >
            Favorite Book
          </span>
        </h1>

        <p
          className="
            mt-6
            text-lg
            text-gray-500
            max-w-3xl
            mx-auto
          "
        >
          Dive into thousands of books across
          technology, motivation, finance,
          fantasy, self-development, education,
          and much more.
        </p>

        {/* SEARCH */}
        <div className="max-w-xl mx-auto mt-10">

          <input
            type="text"
            placeholder="Search books..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="
              input
              input-bordered
              w-full
              rounded-2xl
              shadow-md
              text-lg
            "
          />

        </div>

        {/* STATS */}
        <div className="mt-8">

          <div
            className="
              inline-flex
              items-center
              gap-2
              px-6
              py-3
              rounded-2xl
              bg-base-100
              shadow-md
              border
            "
          >
            📖 {filteredBooks.length}
            {" "}
            Books Available
          </div>

        </div>

        {/* BACK BUTTON */}
        <div className="mt-8">

          <Link to="/">
            <button
              className="
                px-6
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
              ← Back To Home
            </button>
          </Link>

        </div>

      </div>

      {/* BOOK GRID */}
      <div className="mt-16 pb-16">

        {pageLoading ? (

          <div className="text-center py-20">
            <span className="loading loading-spinner loading-lg"></span>
          </div>

        ) : filteredBooks.length === 0 ? (

          <div className="text-center py-20">

            <h3 className="text-2xl font-bold">
              No Books Found
            </h3>

            <p className="text-gray-500 mt-2">
              Try a different search term.
            </p>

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
            {filteredBooks.map((item) => (
              <Cards
                key={item.id}
                item={item}
              />
            ))}
          </div>

        )}

      </div>
    </div>
  );
}

export default Course;