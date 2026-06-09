import React from "react";
import { Route, Routes } from "react-router-dom";

import Home from "./home/Home";
import Courses from "./courses/Courses";

import Signup from "./components/Signup";
import Login from "./components/Login";

import Contact from "./components/Contact";
import About from "./components/About";

import AdminPanel from "./components/AdminPanel";
import CreateBook from "./components/CreateBook";

import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Payment from "./components/Payment";

import ReadBook from "./components/ReadBook";
import BookDetails from "./components/BookDetails";
import Wishlist from "./components/Wishlist";
import Orders from "./components/Orders";
import Library from "./components/Library";

import ProtectedRoute from "./components/ProtectedRoute";

import { Toaster } from "react-hot-toast";
import { useAuth } from "./context/AuthProvider";

function App() {
  const { authUser } = useAuth();

  return (
    <>
      <Routes>
        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* LOGIN / SIGNUP */}
        <Route
          path="/signup"
          element={<Signup />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        {/* PUBLIC PAGES */}
        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        {/* COURSES */}
        <Route
          path="/course"
          element={
            <ProtectedRoute>
              <Courses />
            </ProtectedRoute>
          }
        />

        {/* BOOK DETAILS */}
        <Route
          path="/book/:id"
          element={
            <ProtectedRoute>
              <BookDetails />
            </ProtectedRoute>
          }
        />

        {/* WISHLIST */}
        <Route
          path="/wishlist"
          element={
            <ProtectedRoute>
              <Wishlist />
            </ProtectedRoute>
          }
        />

        {/* ORDERS */}
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />

        {/* LIBRARY */}
        <Route
          path="/library"
          element={
            <ProtectedRoute>
              <Library />
            </ProtectedRoute>
          }
        />

        {/* CART */}
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />

        {/* CHECKOUT */}
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />

        {/* PAYMENT */}
        <Route
          path="/payment"
          element={
            <ProtectedRoute>
              <Payment />
            </ProtectedRoute>
          }
        />

        {/* PDF READER */}
        <Route
          path="/read/:id"
          element={
            <ProtectedRoute>
              <ReadBook />
            </ProtectedRoute>
          }
        />

        {/* ADMIN ROUTES */}
        {authUser?.role === "admin" && (
          <>
            <Route
              path="/admin"
              element={<AdminPanel />}
            />

            <Route
              path="/create"
              element={<CreateBook />}
            />
          </>
        )}

        {/* 404 PAGE */}
        <Route
          path="*"
          element={
            <div className="min-h-screen flex justify-center items-center">
              <div className="text-center">
                <h1
                  className="
                    text-7xl
                    md:text-9xl
                    font-extrabold
                    bg-gradient-to-r
                    from-violet-600
                    to-pink-500
                    bg-clip-text
                    text-transparent
                  "
                >
                  404
                </h1>

                <p className="text-2xl mt-4">
                  Page Not Found
                </p>
              </div>
            </div>
          }
        />
      </Routes>

      <Toaster
        position="top-right"
        reverseOrder={false}
      />
    </>
  );
}

export default App;