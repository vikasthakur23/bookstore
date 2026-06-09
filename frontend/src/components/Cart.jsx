import React from "react";
import { useCart } from "../context/CartProvider";
import { useWishlist } from "../context/WishlistProvider";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import toast from "react-hot-toast";

function Cart() {
  const {
    cart,
    removeFromCart,
    addToCart,
    decreaseQuantity,
  } = useCart();

  const { addToWishlist } = useWishlist();

  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const moveToWishlist = (book) => {
    addToWishlist(book);
    removeFromCart(book.id);
    toast.success("Moved to Wishlist ❤️");
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen max-w-screen-2xl mx-auto px-4 md:px-20 pt-32 pb-20">

        {/* HEADER */}
        <div className="text-center mb-12">

          <span className="inline-block px-4 py-2 rounded-full bg-violet-100 text-violet-600 font-semibold mb-4">
            🛒 Your Shopping Cart
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold">
            Review Your
            <span className="block bg-gradient-to-r from-violet-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              Selected Books
            </span>
          </h1>

          <p className="mt-4 text-gray-500">
            Manage your books before checkout.
          </p>

        </div>

        {cart.length === 0 ? (

          <div className="flex flex-col items-center justify-center py-20">

            <div className="text-9xl mb-6">
              🛒
            </div>

            <h2 className="text-3xl font-bold">
              Your Cart Is Empty
            </h2>

            <p className="text-gray-500 mt-3">
              Add some books to start reading.
            </p>

            <button
              onClick={() =>
                navigate("/course")
              }
              className="mt-8 px-8 py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-violet-600 to-pink-500 hover:scale-105 transition-all"
            >
              Browse Books
            </button>

          </div>

        ) : (

          <div className="grid lg:grid-cols-3 gap-10">

            {/* LEFT SIDE */}
            <div className="lg:col-span-2 space-y-6">

              {cart.map((item) => (

                <div
                  key={item.id}
                  className="bg-base-100 border border-base-300 rounded-3xl p-5 shadow-md hover:shadow-xl transition-all"
                >

                  <div className="flex flex-col md:flex-row gap-6">

                    {/* IMAGE */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full md:w-32 h-44 object-cover rounded-2xl"
                    />

                    {/* DETAILS */}
                    <div className="flex-1">

                      <h2 className="text-2xl font-bold">
                        {item.name}
                      </h2>

                      <p className="text-gray-500 mt-2">
                        {item.title}
                      </p>

                      <div className="mt-5 flex items-center gap-3">

                        <button
                          onClick={() =>
                            decreaseQuantity(
                              item.id
                            )
                          }
                          className="w-10 h-10 rounded-xl bg-gray-200 hover:bg-gray-300"
                        >
                          -
                        </button>

                        <span className="font-bold text-xl">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            addToCart(item)
                          }
                          className="w-10 h-10 rounded-xl bg-violet-600 text-white hover:bg-violet-700"
                        >
                          +
                        </button>

                      </div>

                    </div>

                    {/* PRICE */}
                    <div className="flex flex-col justify-between">

                      <h3 className="text-3xl font-extrabold text-violet-600">
                        ₹
                        {item.price *
                          item.quantity}
                      </h3>

                      <div className="space-y-2">

                        <button
                          onClick={() =>
                            moveToWishlist(item)
                          }
                          className="w-full px-4 py-2 rounded-xl bg-pink-500 text-white hover:bg-pink-600"
                        >
                          ❤️ Wishlist
                        </button>

                        <button
                          onClick={() =>
                            removeFromCart(
                              item.id
                            )
                          }
                          className="w-full px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600"
                        >
                          Remove
                        </button>

                      </div>

                    </div>

                  </div>

                </div>

              ))}

            </div>

            {/* SUMMARY */}
            <div>

              <div className="sticky top-28 bg-base-100 border border-base-300 rounded-3xl p-8 shadow-xl">

                <h2 className="text-2xl font-bold mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4">

                  <div className="flex justify-between">
                    <span>Total Books</span>
                    <span>
                      {cart.reduce(
                        (acc, item) =>
                          acc +
                          item.quantity,
                        0
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Delivery</span>

                    <span className="text-green-600">
                      Free
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Estimated Tax</span>

                    <span>
                      ₹
                      {Math.round(
                        total * 0.18
                      )}
                    </span>
                  </div>

                  <hr />

                  <div className="flex justify-between">

                    <span className="font-bold">
                      Grand Total
                    </span>

                    <span className="text-3xl font-extrabold text-violet-600">
                      ₹
                      {total +
                        Math.round(
                          total * 0.18
                        )}
                    </span>

                  </div>

                </div>

                <div className="mt-8 space-y-2 text-sm text-gray-500">

                  <div>
                    🔒 Secure Checkout
                  </div>

                  <div>
                    🚚 Free Delivery
                  </div>

                  <div>
                    ⚡ Fast Processing
                  </div>

                </div>

                <button
                  onClick={() =>
                    navigate("/checkout")
                  }
                  className="w-full mt-8 py-4 rounded-2xl text-white font-bold text-lg bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-[1.02] transition-all"
                >
                  Proceed To Checkout →
                </button>

              </div>

            </div>

          </div>

        )}

      </div>
    </>
  );
}

export default Cart;