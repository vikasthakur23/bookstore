import React from "react";
import { Link } from "react-router-dom";

import Navbar from "./Navbar";
import Footer from "./Footer";

import { useWishlist } from "../context/WishlistProvider";
import { useCart } from "../context/CartProvider";

function Wishlist() {
  const {
    wishlist,
    removeFromWishlist,
  } = useWishlist();

  const { addToCart } = useCart();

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
              bg-pink-100
              text-pink-600
              font-semibold
              mb-4
            "
          >
            ❤️ My Wishlist
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold">
            Saved Books
          </h1>

          <p className="mt-4 text-gray-500">
            Keep track of books you want to read later.
          </p>

        </div>

        {/* EMPTY STATE */}
        {wishlist.length === 0 ? (

          <div className="text-center py-20">

            <div className="text-8xl mb-6">
              ❤️
            </div>

            <h2 className="text-3xl font-bold">
              Your Wishlist Is Empty
            </h2>

            <p className="mt-3 text-gray-500">
              Save books you love and access them anytime.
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

            {wishlist.map((book) => (

              <div
                key={book.id}
                className="
                  bg-base-100
                  rounded-3xl
                  overflow-hidden
                  border
                  shadow-md
                  hover:shadow-xl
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

                  <div className="flex gap-3 mt-5">

                    <button
                      onClick={() =>
                        addToCart(book)
                      }
                      className="
                        flex-1
                        py-3
                        rounded-xl
                        text-white
                        font-semibold
                        bg-gradient-to-r
                        from-violet-600
                        to-pink-500
                      "
                    >
                      Add To Cart
                    </button>

                    <button
                      onClick={() =>
                        removeFromWishlist(
                          book.id
                        )
                      }
                      className="
                        px-4
                        rounded-xl
                        bg-red-500
                        text-white
                        hover:bg-red-600
                      "
                    >
                      ✕
                    </button>

                  </div>

                  <Link
                    to={`/book/${book.id}`}
                    className="
                      mt-3
                      block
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

export default Wishlist;