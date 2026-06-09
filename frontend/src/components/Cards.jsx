import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartProvider";
import { useWishlist } from "../context/WishlistProvider";
import { useAuth } from "../context/AuthProvider";

function Cards({ item }) {
  const {
    cart,
    addToCart,
    decreaseQuantity,
  } = useCart();

  const { authUser } = useAuth();

  const {
  addToWishlist,
  removeFromWishlist,
  isInWishlist,
} = useWishlist();

  const cartItem = cart.find(
    (book) => book.id === item.id
  );

  const openLoginModal = () => {
    document
      .getElementById("my_modal_3")
      ?.showModal();
  };

  const handleAddToCart = () => {
    if (!authUser) {
      openLoginModal();
      return;
    }

    addToCart(item);
  };


  const handleDecrease = () => {
    if (!authUser) {
      openLoginModal();
      return;
    }

    decreaseQuantity(item.id);
  };

  const handleWishlist = () => {
  if (!authUser) {
    openLoginModal();
    return;
  }

  if (isInWishlist(item.id)) {
    removeFromWishlist(item.id);
  } else {
    addToWishlist(item);
  }
};

  return (
    <div className="p-3">

      <div
        className="
          group
          h-full
          bg-base-100
          rounded-3xl
          overflow-hidden
          border
          border-base-300
          shadow-md
          hover:shadow-2xl
          hover:-translate-y-2
          transition-all
          duration-300
        "
      >

        {/* IMAGE SECTION */}
        <div className="relative overflow-hidden">

          {/* CATEGORY BADGE */}
<div
  className="
    absolute
    top-3
    right-3
    z-10
    badge
    badge-secondary
    shadow-lg
  "
>
  {item.category}
</div>

{/* WISHLIST BUTTON */}
<button
  onClick={handleWishlist}
  className="
    absolute
    top-3
    left-3
    z-10
    w-10
    h-10
    rounded-full
    bg-white
    shadow-lg
    flex
    items-center
    justify-center
    text-xl
    hover:scale-110
    transition-all
  "
>
  {isInWishlist(item.id) ? "❤️" : "🤍"}
</button>

       <Link to={`/book/${item.id}`}>
  <img
    src={item.image}
    alt={item.name}
    className="
      w-full
      h-72
      object-cover
      group-hover:scale-110
      transition-transform
      duration-500
      cursor-pointer
    "
  />
</Link>

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black/20
              to-transparent
            "
          />
        </div>

        {/* BODY */}
        <div className="p-5 flex flex-col h-[320px]">

          {/* TITLE */}
          <Link
  to={`/book/${item.id}`}
  className="
    text-xl
    font-bold
    line-clamp-2
    min-h-[56px]
    hover:text-violet-600
    transition-colors
    cursor-pointer
  "
>
  {item.name}
</Link>
<Link
  to={`/book/${item.id}`}
  className="
    mt-4
    w-full
    flex
    justify-center
    items-center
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

          {/* RATING */}
          <div className="mt-2 text-yellow-500">
            ⭐⭐⭐⭐⭐
          </div>

          {/* DESCRIPTION */}
          <p
            className="
              mt-3
              text-sm
              text-gray-500
              dark:text-gray-400
              line-clamp-3
              flex-grow
            "
          >
            {item.title}
          </p>

          {/* PRICE + ACTIONS */}
          <div className="mt-5">

            <div className="flex justify-between items-center">

              {/* PRICE */}
              <div>
                <p className="text-xs text-gray-400">
                  Price
                </p>

                <h3
                  className="
                    text-2xl
                    font-extrabold
                    text-violet-600
                  "
                >
                  ₹{item.price}
                </h3>
              </div>

              {/* CART CONTROLS */}
              {cartItem ? (

                <div
                  className="
                    flex
                    items-center
                    gap-3
                    bg-base-200
                    px-3
                    py-2
                    rounded-xl
                  "
                >

                  <button
                    onClick={handleDecrease}
                    className="
                      w-8
                      h-8
                      rounded-lg
                      bg-gray-300
                      hover:bg-gray-400
                      font-bold
                      transition
                    "
                  >
                    -
                  </button>

                  <span className="font-bold text-lg">
                    {cartItem.quantity}
                  </span>

                  <button
                    onClick={handleAddToCart}
                    className="
                      w-8
                      h-8
                      rounded-lg
                      bg-gradient-to-r
                      from-violet-600
                      to-pink-500
                      text-white
                      hover:scale-110
                      transition
                    "
                  >
                    +
                  </button>

                </div>

              ) : (

                <button
                  onClick={handleAddToCart}
                  className="
                    px-5
                    py-2.5
                    rounded-xl
                    text-white
                    font-semibold
                    bg-gradient-to-r
                    from-violet-600
                    to-pink-500
                    hover:shadow-lg
                    hover:scale-105
                    transition-all
                  "
                >
                  Add To Cart
                </button>

              )}
            </div>

            {/* FREE BOOK BUTTON */}
            {item.free && (
              authUser ? (
                <Link
                  to={`/read/${item.id}`}
                  className="
                    mt-4
                    w-full
                    flex
                    justify-center
                    items-center
                    py-3
                    rounded-xl
                    font-semibold
                    text-white
                    bg-gradient-to-r
                    from-emerald-500
                    to-green-600
                    hover:shadow-lg
                    hover:scale-[1.02]
                    transition-all
                  "
                >
                  📖 Read Free Book
                </Link>
              ) : (
                <button
                  onClick={openLoginModal}
                  className="
                    mt-4
                    w-full
                    py-3
                    rounded-xl
                    font-semibold
                    text-white
                    bg-gray-500
                    hover:bg-gray-600
                    transition-all
                  "
                >
                  🔒 Login To Read
                </button>
                
              )
              
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default Cards;