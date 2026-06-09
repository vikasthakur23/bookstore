import React, { useState } from "react";
import { useCart } from "../context/CartProvider";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import toast from "react-hot-toast";

function Checkout() {
  const { cart } = useCart();
  const navigate = useNavigate();

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 500 ? 0 : 49;

  const gst = Math.round(subtotal * 0.18);

  const applyCoupon = () => {
    if (coupon === "SAVE10") {
      setDiscount(Math.round(subtotal * 0.1));
      toast.success("10% Discount Applied");
    } else if (coupon === "BOOK20") {
      setDiscount(Math.round(subtotal * 0.2));
      toast.success("20% Discount Applied");
    } else {
      setDiscount(0);
      toast.error("Invalid Coupon");
    }
  };

  const finalTotal =
    subtotal + gst + shipping - discount;

  return (
    <>
      <Navbar />

      <div className="min-h-screen max-w-screen-2xl mx-auto px-4 md:px-20 pt-32 pb-20">

        {/* HEADER */}
        <div className="text-center mb-12">

          <span className="inline-block px-4 py-2 rounded-full bg-green-100 text-green-600 font-semibold mb-4">
            💳 Secure Checkout
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold">
            Complete Your
            <span className="block bg-gradient-to-r from-violet-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              Purchase
            </span>
          </h1>

          <p className="mt-4 text-gray-500">
            Review your order before payment.
          </p>

        </div>

        {cart.length === 0 ? (

          <div className="text-center py-20">

            <div className="text-8xl mb-6">
              🛒
            </div>

            <h2 className="text-3xl font-bold">
              Cart Is Empty
            </h2>

            <p className="text-gray-500 mt-3">
              Add books before checkout.
            </p>

            <button
              onClick={() => navigate("/course")}
              className="mt-8 px-8 py-3 rounded-xl text-white bg-gradient-to-r from-violet-600 to-pink-500"
            >
              Browse Books
            </button>

          </div>

        ) : (

          <div className="grid lg:grid-cols-3 gap-10">

            {/* ORDER ITEMS */}
            <div className="lg:col-span-2">

              <div className="bg-base-100 border rounded-3xl p-8 shadow-lg">

                <h2 className="text-2xl font-bold mb-6">
                  Order Items
                </h2>

                {cart.map((item) => (

                  <div
                    key={item.id}
                    className="flex justify-between items-center border-b py-5"
                  >

                    <div className="flex items-center gap-4">

                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-28 object-cover rounded-xl"
                      />

                      <div>

                        <h3 className="font-bold">
                          {item.name}
                        </h3>

                        <p className="text-gray-500">
                          Qty: {item.quantity}
                        </p>

                      </div>

                    </div>

                    <div className="font-bold text-violet-600">
                      ₹{item.price * item.quantity}
                    </div>

                  </div>

                ))}

              </div>

            </div>

            {/* SUMMARY */}
            <div>

              <div className="sticky top-28 bg-base-100 border rounded-3xl p-8 shadow-xl">

                <h2 className="text-2xl font-bold mb-6">
                  Order Summary
                </h2>

                {/* COUPON */}
                <div className="mb-6">

                  <input
                    type="text"
                    placeholder="Coupon Code"
                    value={coupon}
                    onChange={(e) =>
                      setCoupon(e.target.value)
                    }
                    className="input input-bordered w-full rounded-xl"
                  />

                  <button
                    onClick={applyCoupon}
                    className="btn btn-secondary w-full mt-3 rounded-xl"
                  >
                    Apply Coupon
                  </button>

                  <p className="text-xs mt-2 text-gray-500">
                    Try: SAVE10 or BOOK20
                  </p>

                </div>

                <div className="space-y-4">

                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>GST (18%)</span>
                    <span>₹{gst}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Delivery</span>

                    <span className="text-green-600">
                      {shipping === 0
                        ? "FREE"
                        : `₹${shipping}`}
                    </span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-₹{discount}</span>
                    </div>
                  )}

                  <hr />

                  <div className="flex justify-between items-center">

                    <span className="font-bold text-lg">
                      Total
                    </span>

                    <span className="text-3xl font-extrabold text-violet-600">
                      ₹{finalTotal}
                    </span>

                  </div>

                </div>

                {/* TRUST BADGES */}
                <div className="mt-8 space-y-3 text-sm text-gray-500">

                  <div>🔒 Secure Payment</div>

                  <div>⚡ Instant Processing</div>

                  <div>🚚 Fast Delivery</div>

                  <div>✅ Trusted Checkout</div>

                </div>

                <button
                  onClick={() =>
                    navigate("/payment")
                  }
                  className="w-full mt-8 py-4 rounded-2xl text-white text-lg font-bold bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-[1.02] transition-all"
                >
                  Pay ₹{finalTotal} →
                </button>

              </div>

            </div>

          </div>

        )}

      </div>
    </>
  );
}

export default Checkout;