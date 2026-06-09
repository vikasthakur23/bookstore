import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartProvider";
import { useAuth } from "../context/AuthProvider";
import Navbar from "./Navbar";

function Payment() {
  const navigate = useNavigate();
 const { cart, clearCart } = useCart();

const {
  addPurchasedBooks,
} = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePayment = (e) => {
  e.preventDefault();

  if (
    !formData.name ||
    !formData.cardNumber ||
    !formData.expiry ||
    !formData.cvv
  ) {
    alert("Please fill all payment details");
    return;
  }

  // SAVE ORDER HISTORY
  const existingOrders =
    JSON.parse(
      localStorage.getItem("orders")
    ) || [];

  const newOrder = {
    id: Date.now(),
    date: new Date().toLocaleString(),
    total: cart.reduce(
      (sum, item) =>
        sum + item.price * item.quantity,
      0
    ),
    items: cart,
  };

  localStorage.setItem(
    "orders",
    JSON.stringify([
      newOrder,
      ...existingOrders,
    ])
  );

  // SAVE PURCHASED BOOKS
  addPurchasedBooks(cart);

  alert("✅ Payment Successful!");
  alert("🎉 Order Placed Successfully!");

  clearCart();

  navigate("/");
};

  return (
    <>
      <Navbar />

      <div className="min-h-screen pt-32 pb-20 px-4 md:px-20">

        {/* HEADER */}
        <div className="text-center mb-12">

          <span
            className="
              inline-block
              px-4
              py-2
              rounded-full
              bg-green-100
              text-green-600
              font-semibold
              mb-4
            "
          >
            🔒 Secure Payment
          </span>

          <h1
            className="
              text-4xl
              md:text-6xl
              font-extrabold
            "
          >
            Complete Your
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
              Payment
            </span>
          </h1>

          <p className="mt-4 text-gray-500">
            Enter your card details securely to complete your purchase.
          </p>

        </div>

        {/* PAYMENT CARD */}
        <div className="max-w-2xl mx-auto">

          <div
            className="
              bg-base-100
              border
              border-base-300
              rounded-3xl
              shadow-2xl
              p-8
              md:p-10
            "
          >

            {/* CARD PREVIEW */}
            <div
              className="
                mb-10
                rounded-3xl
                p-6
                text-white
                bg-gradient-to-r
                from-violet-600
                via-purple-600
                to-pink-500
                shadow-xl
              "
            >
              <div className="flex justify-between items-center">

                <div>
                  <p className="text-sm opacity-80">
                    Card Holder
                  </p>

                  <h3 className="font-bold text-lg">
                    {formData.name || "Your Name"}
                  </h3>
                </div>

                <div className="text-3xl">
                  💳
                </div>
              </div>

              <div className="mt-8 text-2xl tracking-widest">
                {formData.cardNumber ||
                  "**** **** **** ****"}
              </div>

              <div className="mt-6 flex justify-between">

                <div>
                  <p className="text-xs opacity-80">
                    Expiry
                  </p>

                  <p>
                    {formData.expiry || "MM/YY"}
                  </p>
                </div>

                <div>
                  <p className="text-xs opacity-80">
                    CVV
                  </p>

                  <p>
                    {formData.cvv
                      ? "***"
                      : "***"}
                  </p>
                </div>

              </div>
            </div>

            {/* FORM */}
            <form
              onSubmit={handlePayment}
              className="space-y-6"
            >

              {/* CARD HOLDER */}
              <div>

                <label className="font-semibold block mb-2">
                  Card Holder Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  className="
                    input
                    input-bordered
                    w-full
                    rounded-xl
                  "
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* CARD NUMBER */}
              <div>

                <label className="font-semibold block mb-2">
                  Card Number
                </label>

                <input
                  type="text"
                  name="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  className="
                    input
                    input-bordered
                    w-full
                    rounded-xl
                  "
                  value={formData.cardNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* EXPIRY + CVV */}
              <div className="grid grid-cols-2 gap-5">

                <div>
                  <label className="font-semibold block mb-2">
                    Expiry Date
                  </label>

                  <input
                    type="text"
                    name="expiry"
                    placeholder="MM/YY"
                    className="
                      input
                      input-bordered
                      w-full
                      rounded-xl
                    "
                    value={formData.expiry}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="font-semibold block mb-2">
                    CVV
                  </label>

                  <input
                    type="password"
                    name="cvv"
                    placeholder="123"
                    className="
                      input
                      input-bordered
                      w-full
                      rounded-xl
                    "
                    value={formData.cvv}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              {/* SECURITY MESSAGE */}
              <div
                className="
                  bg-green-50
                  border
                  border-green-200
                  text-green-700
                  p-4
                  rounded-xl
                "
              >
                🔒 Secure Payment Gateway (Demo Project)
              </div>

              {/* TRUST BADGES */}
              <div className="grid grid-cols-3 gap-3 text-center">

                <div
                  className="
                    bg-base-200
                    rounded-xl
                    py-3
                    text-sm
                  "
                >
                  🔐 Secure
                </div>

                <div
                  className="
                    bg-base-200
                    rounded-xl
                    py-3
                    text-sm
                  "
                >
                  ⚡ Fast
                </div>

                <div
                  className="
                    bg-base-200
                    rounded-xl
                    py-3
                    text-sm
                  "
                >
                  ✅ Trusted
                </div>

              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="
                  w-full
                  py-4
                  rounded-2xl
                  text-white
                  text-lg
                  font-bold
                  bg-gradient-to-r
                  from-green-500
                  to-emerald-600
                  hover:scale-[1.02]
                  transition-all
                "
              >
                Pay Now →
              </button>

            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Payment;