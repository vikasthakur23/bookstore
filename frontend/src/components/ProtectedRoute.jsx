import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

function ProtectedRoute({ children }) {
  const { authUser, loading } = useAuth();
  const location = useLocation();

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="text-center">

          <span className="loading loading-spinner loading-lg"></span>

          <p className="mt-4 text-lg text-gray-500">
            Checking authentication...
          </p>

        </div>
      </div>
    );
  }

  // Not logged in
  if (!authUser) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  // Logged in
  return children;
}

export default ProtectedRoute;