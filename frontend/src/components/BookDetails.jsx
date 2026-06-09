import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import books from "../books.json";

import Navbar from "./Navbar";
import Footer from "./Footer";

import { useCart } from "../context/CartProvider";
import { useWishlist } from "../context/WishlistProvider";

function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart, buyNow } = useCart();

  const {
    wishlist,
    addToWishlist,
    removeFromWishlist,
  } = useWishlist();

  const book = books.find(
    (item) => item.id === Number(id)
  );

  const isWishlisted = wishlist.some(
    (item) => item.id === book?.id
  );

  if (!book) {
    return (
      <>
        <Navbar />

        <div className="min-h-screen flex justify-center items-center">
          <div className="text-center">

            <div className="text-8xl mb-6">
              📚
            </div>

            <h1 className="text-4xl font-bold">
              Book Not Found
            </h1>

            <Link
              to="/course"
              className="
                mt-6
                inline-block
                px-6
                py-3
                rounded-xl
                bg-gradient-to-r
                from-violet-600
                to-pink-500
                text-white
                font-semibold
              "
            >
              Back To Books
            </Link>

          </div>
        </div>

        <Footer />
      </>
    );
  }

  const handleBuyNow = () => {
    buyNow(book);
    navigate("/checkout");
  };

  const relatedBooks = books
    .filter(
      (b) =>
        b.category === book.category &&
        b.id !== book.id
    )
    .slice(0, 3);

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 md:px-10 pt-32 pb-16">

        {/* BOOK DETAILS */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* IMAGE */}
          <div className="flex justify-center">

            <img
              src={book.image}
              alt={book.name}
              className="
                w-full
                max-w-md
                rounded-3xl
                shadow-2xl
                hover:scale-105
                transition-all
                duration-500
              "
            />

          </div>

          {/* INFO */}
          <div>

            <div className="badge badge-secondary mb-4">
              {book.category}
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold">
              {book.name}
            </h1>

            <div className="mt-4 text-yellow-500 text-xl">
              ⭐⭐⭐⭐⭐
            </div>

            <p className="mt-6 text-lg text-gray-500">
              {book.title}
            </p>

            <div className="mt-8">

              <h2 className="text-5xl font-bold text-violet-600">
                ₹{book.price}
              </h2>

            </div>

            {/* ACTION BUTTONS */}
            <div className="mt-8 flex flex-wrap gap-4">

              <button
                onClick={() => addToCart(book)}
                className="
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
                🛒 Add To Cart
              </button>

              <button
                onClick={handleBuyNow}
                className="
                  px-8
                  py-3
                  rounded-xl
                  text-white
                  font-semibold
                  bg-gradient-to-r
                  from-orange-500
                  to-red-500
                "
              >
                ⚡ Buy Now
              </button>

              {isWishlisted ? (
                <button
                  onClick={() =>
                    removeFromWishlist(book.id)
                  }
                  className="
                    px-8
                    py-3
                    rounded-xl
                    bg-red-500
                    text-white
                    font-semibold
                  "
                >
                  ❤️ Remove Wishlist
                </button>
              ) : (
                <button
                  onClick={() =>
                    addToWishlist(book)
                  }
                  className="
                    px-8
                    py-3
                    rounded-xl
                    border
                    border-pink-500
                    text-pink-500
                    font-semibold
                  "
                >
                  🤍 Add Wishlist
                </button>
              )}

              {book.free && (
                <Link
                  to={`/read/${book.id}`}
                  className="
                    px-8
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

            {/* BOOK INFO */}
            <div className="mt-10 bg-base-200 rounded-2xl p-6">

              <h3 className="font-bold text-xl mb-4">
                Book Information
              </h3>

              <div className="space-y-3">

                <p>
                  <strong>Category:</strong>{" "}
                  {book.category}
                </p>

                <p>
                  <strong>Price:</strong> ₹
                  {book.price}
                </p>

                <p>
                  <strong>Availability:</strong>{" "}
                  In Stock
                </p>

                <p>
                  <strong>Format:</strong> PDF /
                  Digital
                </p>

              </div>

            </div>

            {/* ABOUT */}
            <div className="mt-8 p-6 rounded-2xl bg-base-200">

              <h3 className="font-bold text-xl mb-3">
                About This Book
              </h3>

              <p className="text-gray-500 leading-relaxed">
                {book.title}. This book is part
                of our collection designed to
                help readers improve knowledge,
                productivity, personal growth,
                financial awareness and learning
                skills.
              </p>

            </div>

          </div>

        </div>

        {/* RELATED BOOKS */}
        <div className="mt-24">

          <h2 className="text-3xl font-bold mb-8">
            Related Books
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {relatedBooks.map((item) => (

              <Link
                key={item.id}
                to={`/book/${item.id}`}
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
                  src={item.image}
                  alt={item.name}
                  className="
                    w-full
                    h-72
                    object-cover
                  "
                />

                <div className="p-5">

                  <h3 className="font-bold text-xl">
                    {item.name}
                  </h3>

                  <p className="text-gray-500 mt-2">
                    {item.title}
                  </p>

                  <p className="text-violet-600 font-bold text-xl mt-4">
                    ₹{item.price}
                  </p>

                </div>

              </Link>

            ))}

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default BookDetails;