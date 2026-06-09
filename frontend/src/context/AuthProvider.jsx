import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { jwtDecode } from "jwt-decode";

const AuthContext = createContext();

export default function AuthProvider({
  children,
}) {
  const [authUser, setAuthUser] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  // PURCHASED BOOKS
  const [purchasedBooks, setPurchasedBooks] =
    useState(() => {
      const stored =
        localStorage.getItem(
          "purchasedBooks"
        );

      return stored
        ? JSON.parse(stored)
        : [];
    });

  // SAVE PURCHASED BOOKS
  useEffect(() => {
    localStorage.setItem(
      "purchasedBooks",
      JSON.stringify(purchasedBooks)
    );
  }, [purchasedBooks]);

  const addPurchasedBooks = (books) => {
    setPurchasedBooks((prev) => {
      const existingIds = prev.map(
        (book) => book.id
      );

      const newBooks = books.filter(
        (book) =>
          !existingIds.includes(book.id)
      );

      return [...prev, ...newBooks];
    });
  };

  const storeToken = (serverToken) => {
    if (!serverToken) return;

    localStorage.setItem(
      "token",
      serverToken
    );

    try {
      const decoded =
        jwtDecode(serverToken);

      setAuthUser(decoded);
    } catch (err) {
      console.error(
        "Invalid token",
        err
      );
    }
  };

  const logout = () => {
    setAuthUser(null);

    localStorage.removeItem("token");
  };

  useEffect(() => {
    const token =
      localStorage.getItem("token");

    if (token) {
      try {
        const decoded =
          jwtDecode(token);

        if (
          decoded.exp &&
          decoded.exp * 1000 <
            Date.now()
        ) {
          localStorage.removeItem(
            "token"
          );

          setAuthUser(null);
        } else {
          setAuthUser(decoded);
        }
      } catch (err) {
        localStorage.removeItem(
          "token"
        );

        setAuthUser(null);
      }
    }

    setLoading(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        authUser,
        storeToken,
        logout,
        loading,

        purchasedBooks,
        addPurchasedBooks,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () =>
  useContext(AuthContext);