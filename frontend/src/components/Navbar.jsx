import React, { useEffect, useState } from "react";
import Login from "./Login";
import Logout from "./Logout";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
import { useCart } from "../context/CartProvider";
import { useWishlist } from "../context/WishlistProvider";

function Navbar() {
  const navigate = useNavigate();

  const { authUser } = useAuth();
  const { cart } = useCart();
const { wishlist } = useWishlist();

const totalCartItems = cart.reduce(
  (total, item) => total + item.quantity,
  0
);

const totalWishlistItems = wishlist.length;

  const [sticky, setSticky] = useState(false);

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });
  

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);

    const handleScroll = () => {
      setSticky(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [theme]);

  const changeTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const handleCourseClick = (e) => {
    if (!authUser) {
      e.preventDefault();
      navigate("/login");
    }
  };

  const navClass = ({ isActive }) =>
    `
      px-4 py-2 rounded-xl font-medium transition-all duration-300
      ${
        isActive
          ? "bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow-lg"
          : "hover:bg-base-200"
      }
    `;

 const navItems = (
  <>
  <li>
  <NavLink to="/library" className={navClass}>
    Library
  </NavLink>
</li>

<li>
  <NavLink to="/orders" className={navClass}>
    Orders
  </NavLink>
</li>
    <li>
      <NavLink to="/" className={navClass}>
        Home
      </NavLink>
    </li>

    <li>
      <NavLink
        to="/course"
        className={navClass}
        onClick={handleCourseClick}
      >
        Books
      </NavLink>
    </li>

    <li>
      <NavLink to="/wishlist" className={navClass}>
        <div className="flex items-center gap-2">
          Wishlist
          {totalWishlistItems > 0 && (
            <span className="badge badge-error badge-sm">
              {totalWishlistItems}
            </span>
          )}
        </div>
      </NavLink>
    </li>

    <li>
      <NavLink to="/contact" className={navClass}>
        Contact
      </NavLink>
    </li>

    <li>
      <NavLink to="/about" className={navClass}>
        About
      </NavLink>
    </li>

    <li>
      <NavLink to="/cart" className={navClass}>
        <div className="flex items-center gap-2">
          Cart
          {totalCartItems > 0 && (
            <span className="badge badge-secondary badge-sm">
              {totalCartItems}
            </span>
          )}
        </div>
      </NavLink>
    </li>

    {authUser?.role === "admin" && (
      <li>
        <NavLink to="/admin" className={navClass}>
          Admin
        </NavLink>
      </li>
    )}
  </>
);

  return (
    <div
      className={`
        fixed top-0 left-0 right-0 z-50
        transition-all duration-300
        ${
          sticky
            ? "backdrop-blur-xl bg-base-100/80 shadow-lg border-b border-base-300"
            : "bg-transparent"
        }
      `}
    >
      <div className="max-w-screen-2xl mx-auto px-4 md:px-12 lg:px-20">
        <div className="navbar py-2">

          {/* LEFT */}
          <div className="navbar-start">

            {/* MOBILE MENU */}
            <div className="dropdown lg:hidden">

              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost rounded-xl"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </div>

              <ul
                tabIndex={0}
                className="
                  menu menu-sm dropdown-content
                  mt-3 z-[100]
                  p-3 shadow-xl
                  bg-base-100
                  rounded-2xl
                  w-60
                "
              >
                
                {navItems}
                
              </ul>
            </div>

            {/* LOGO */}
            <NavLink
              to="/"
              className="
                text-3xl font-extrabold
                bg-gradient-to-r
                from-violet-600
                via-purple-600
                to-pink-500
                bg-clip-text
                text-transparent
                tracking-wide
              "
            >
              BookStore
            </NavLink>
          </div>

          {/* CENTER */}
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal gap-2 px-1">
              {navItems}
            </ul>
          </div>

          {/* RIGHT */}
          <div className="navbar-end gap-2">

            {/* SEARCH */}
            <div className="hidden md:flex">
              <label
                className="
                  flex items-center gap-2
                  px-4 py-2
                  rounded-xl
                  border
                  border-base-300
                  bg-base-100/70
                  backdrop-blur-md
                  focus-within:ring-2
                  focus-within:ring-violet-500
                "
              >
                <svg
                  className="h-5 w-5 opacity-60"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
                  />
                </svg>

                <input
                  type="search"
                  placeholder="Search books..."
                  className="bg-transparent outline-none w-36 lg:w-52"
                />
              </label>
            </div>

            {/* THEME TOGGLE */}
            <button
              onClick={changeTheme}
              className="
                btn btn-circle btn-ghost
                hover:bg-base-200
              "
            >
              {theme === "light" ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 18a6 6 0 100-12 6 6 0 000 12z" />
                  <path
                    fillRule="evenodd"
                    d="M12 2a1 1 0 011 1v2a1 1 0 11-2 0V3a1 1 0 011-1zm0 16a1 1 0 011 1v2a1 1 0 11-2 0v-2a1 1 0 011-1zm10-7a1 1 0 100 2h-2a1 1 0 100-2h2zM4 12a1 1 0 100 2H2a1 1 0 100-2h2zm14.95-6.536a1 1 0 010 1.414l-1.414 1.414A1 1 0 1116.12 6.88l1.414-1.414a1 1 0 011.414 0zM7.88 17.536a1 1 0 010 1.414L6.464 20.364A1 1 0 115.05 18.95l1.414-1.414a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M21.752 15.002A9.718 9.718 0 0112 22c-5.523 0-10-4.477-10-10 0-4.175 2.56-7.752 6.197-9.258a.75.75 0 01.98.922A8.25 8.25 0 0018.336 14.8a.75.75 0 01.916.202.75.75 0 01-.02 0z" />
                </svg>
              )}
            </button>

          {!authUser ? (
  <>
    <button
      className="
        btn
        border-0
        text-white
        rounded-xl
        bg-gradient-to-r
        from-violet-600
        to-pink-500
      "
      onClick={() =>
        document
          .getElementById("my_modal_3")
          .showModal()
      }
    >
      Login
    </button>

    <Login />
  </>
) : (
  <div className="dropdown dropdown-end">

    <div
      tabIndex={0}
      role="button"
      className="
        btn
        btn-ghost
        rounded-full
      "
    >
      👤
    </div>

    <ul
      tabIndex={0}
      className="
        menu
        menu-sm
        dropdown-content
        mt-3
        z-[100]
        p-3
        shadow-xl
        bg-base-100
        rounded-2xl
        w-56
      "
    >

      <li className="font-bold px-2 py-2">
        {authUser.fullname || "User"}
      </li>

      <li>
        <NavLink to="/wishlist">
          ❤️ Wishlist
        </NavLink>
      </li>
      <li>
  <NavLink to="/library">
    📚 My Library
  </NavLink>
</li>

<li>
  <NavLink to="/orders">
    📦 Orders
  </NavLink>
</li>

      <li>
        <NavLink to="/cart">
          🛒 Cart
        </NavLink>
      </li>

      {authUser?.role === "admin" && (
        <li>
          <NavLink to="/admin">
            ⚙ Admin Panel
          </NavLink>
        </li>
      )}

      <li>
        <Logout />
      </li>

    </ul>

  </div>
)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;