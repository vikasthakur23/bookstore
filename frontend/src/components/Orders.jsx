import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Orders() {
  const orders =
    JSON.parse(localStorage.getItem("orders")) || [];

  return (
    <>
      <Navbar />

      <div className="min-h-screen pt-32 pb-20 px-4 md:px-20">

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
            📦 Order History
          </div>

          <h1
            className="
              text-4xl
              md:text-6xl
              font-extrabold
            "
          >
            My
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
              Orders
            </span>
          </h1>

          <p className="mt-4 text-gray-500">
            View all your purchased books and order details.
          </p>

        </div>

        {/* EMPTY STATE */}
        {orders.length === 0 ? (

          <div className="text-center py-20">

            <div className="text-8xl mb-6">
              📭
            </div>

            <h2 className="text-3xl font-bold">
              No Orders Yet
            </h2>

            <p className="mt-4 text-gray-500">
              Your purchased books will appear here.
            </p>

          </div>

        ) : (

          <div className="max-w-5xl mx-auto space-y-8">

            {orders.map((order) => (

              <div
                key={order.id}
                className="
                  bg-base-100
                  border
                  border-base-300
                  rounded-3xl
                  shadow-lg
                  overflow-hidden
                "
              >

                {/* ORDER HEADER */}
                <div
                  className="
                    bg-gradient-to-r
                    from-violet-600
                    to-pink-500
                    text-white
                    p-5
                  "
                >

                  <div className="flex flex-wrap justify-between gap-4">

                    <div>
                      <h3 className="font-bold text-lg">
                        Order #{order.id}
                      </h3>

                      <p className="text-sm opacity-90">
                        {order.date}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-sm opacity-90">
                        Total Amount
                      </p>

                      <h3 className="text-2xl font-bold">
                        ₹{order.total}
                      </h3>
                    </div>

                  </div>

                </div>

                {/* BOOKS */}
                <div className="p-6">

                  <div className="space-y-4">

                    {order.items.map((book) => (

                      <div
                        key={book.id}
                        className="
                          flex
                          items-center
                          gap-4
                          border-b
                          pb-4
                        "
                      >

                        <img
                          src={book.image}
                          alt={book.name}
                          className="
                            w-20
                            h-24
                            rounded-xl
                            object-cover
                          "
                        />

                        <div className="flex-1">

                          <h4 className="font-bold">
                            {book.name}
                          </h4>

                          <p className="text-gray-500 text-sm">
                            {book.title}
                          </p>

                        </div>

                        <div className="text-right">

                          <p className="font-semibold">
                            Qty: {book.quantity}
                          </p>

                          <p className="text-violet-600 font-bold">
                            ₹
                            {book.price *
                              book.quantity}
                          </p>

                        </div>

                      </div>

                    ))}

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

export default Orders;