import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Freebook from "../components/Freebook";
import Banner from "../components/Banner";
import Footer from "../components/Footer";

function Home() {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* BACKGROUND DECORATIONS */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="absolute top-[500px] right-0 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <Banner />

      {/* FEATURES SECTION */}
      <section className="max-w-screen-2xl mx-auto px-4 md:px-20 py-16">

        <div className="text-center mb-12">

          <h2 className="text-3xl md:text-4xl font-bold">
            Why Choose
            <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
              {" "}BookStore?
            </span>
          </h2>

          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Discover quality books, instant access, affordable pricing,
            and a seamless reading experience.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-base-100 shadow-lg rounded-3xl p-8 border border-base-300 hover:-translate-y-2 transition-all">
            <div className="text-5xl mb-4">📚</div>

            <h3 className="text-xl font-bold mb-3">
              Massive Collection
            </h3>

            <p className="text-gray-500">
              Explore thousands of educational books,
              novels, and premium resources.
            </p>
          </div>

          <div className="bg-base-100 shadow-lg rounded-3xl p-8 border border-base-300 hover:-translate-y-2 transition-all">
            <div className="text-5xl mb-4">⚡</div>

            <h3 className="text-xl font-bold mb-3">
              Instant Access
            </h3>

            <p className="text-gray-500">
              Access your favorite books immediately
              after adding them to your collection.
            </p>
          </div>

          <div className="bg-base-100 shadow-lg rounded-3xl p-8 border border-base-300 hover:-translate-y-2 transition-all">
            <div className="text-5xl mb-4">🔒</div>

            <h3 className="text-xl font-bold mb-3">
              Secure Experience
            </h3>

            <p className="text-gray-500">
              Safe browsing and reliable services
              designed for every reader.
            </p>
          </div>

        </div>
      </section>
      {/* BOOK CATEGORIES */}
<section className="max-w-screen-2xl mx-auto px-4 md:px-20 py-16">

  <div className="text-center mb-12">

    <h2 className="text-4xl font-bold">
      Browse Categories
    </h2>

    <p className="mt-3 text-gray-500">
      Find books from your favorite category.
    </p>

  </div>

  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

    <div className="bg-base-100 p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition">
      💻
      <h3 className="font-bold mt-3">
        Programming
      </h3>
    </div>

    <div className="bg-base-100 p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition">
      💰
      <h3 className="font-bold mt-3">
        Finance
      </h3>
    </div>

    <div className="bg-base-100 p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition">
      🚀
      <h3 className="font-bold mt-3">
        Motivation
      </h3>
    </div>

    <div className="bg-base-100 p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition">
      📖
      <h3 className="font-bold mt-3">
        Education
      </h3>
    </div>

  </div>

</section>

      {/* FREE BOOKS */}
      <section className="py-10">
        <Freebook />
      </section>
      {/* TESTIMONIALS */}
<section className="max-w-screen-2xl mx-auto px-4 md:px-20 py-20">

  <div className="text-center mb-12">

    <h2 className="text-4xl font-bold">
      What Readers Say
    </h2>

  </div>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="bg-base-100 rounded-3xl p-8 shadow-lg">
      <div className="text-yellow-500 mb-3">
        ⭐⭐⭐⭐⭐
      </div>

      <p className="text-gray-500">
        Amazing collection of books and
        a very clean interface.
      </p>

      <h4 className="font-bold mt-5">
        Rahul Sharma
      </h4>
    </div>

    <div className="bg-base-100 rounded-3xl p-8 shadow-lg">
      <div className="text-yellow-500 mb-3">
        ⭐⭐⭐⭐⭐
      </div>

      <p className="text-gray-500">
        Easy to browse and read free books.
        Excellent user experience.
      </p>

      <h4 className="font-bold mt-5">
        Priya Verma
      </h4>
    </div>

    <div className="bg-base-100 rounded-3xl p-8 shadow-lg">
      <div className="text-yellow-500 mb-3">
        ⭐⭐⭐⭐⭐
      </div>

      <p className="text-gray-500">
        Modern design with useful features
        like wishlist and cart.
      </p>

      <h4 className="font-bold mt-5">
        Aman Gupta
      </h4>
    </div>

  </div>

</section>

      {/* NEWSLETTER SECTION */}
      <section className="max-w-screen-2xl mx-auto px-4 md:px-20 py-20">

        <div
          className="
            rounded-3xl
            bg-gradient-to-r
            from-violet-600
            via-purple-600
            to-pink-500
            p-10
            md:p-16
            text-white
            text-center
            shadow-2xl
          "
        >
          <h2 className="text-3xl md:text-5xl font-bold">
            Join Our Reading Community
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-white/90">
            Stay updated with new arrivals, bestselling books,
            special discounts, and exclusive content.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center mt-8">

            <input
              type="email"
              placeholder="Enter your email"
              className="
                px-5 py-3
                rounded-xl
                text-black
                outline-none
                w-full
                md:w-96
              "
            />

            <button
              className="
                px-8 py-3
                rounded-xl
                bg-white
                text-violet-700
                font-bold
                hover:scale-105
                transition-all
              "
            >
              Subscribe
            </button>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
      {/* PLATFORM STATS */}
<section className="max-w-screen-2xl mx-auto px-4 md:px-20 py-20">

  <div className="grid md:grid-cols-4 gap-8">

    <div className="text-center">
      <h2 className="text-5xl font-extrabold text-violet-600">
        5000+
      </h2>
      <p className="text-gray-500 mt-2">
        Books
      </p>
    </div>

    <div className="text-center">
      <h2 className="text-5xl font-extrabold text-pink-500">
        10K+
      </h2>
      <p className="text-gray-500 mt-2">
        Readers
      </p>
    </div>

    <div className="text-center">
      <h2 className="text-5xl font-extrabold text-purple-600">
        300+
      </h2>
      <p className="text-gray-500 mt-2">
        Free Books
      </p>
    </div>

    <div className="text-center">
      <h2 className="text-5xl font-extrabold text-green-600">
        24/7
      </h2>
      <p className="text-gray-500 mt-2">
        Availability
      </p>
    </div>

  </div>

</section>
    </div>
  );
}

export default Home;