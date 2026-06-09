import React, { useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

function About() {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <>
      <Navbar />

      <div className="relative overflow-hidden min-h-screen pt-28 pb-20">

        {/* Background Glow */}
        <div className="absolute top-20 left-0 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-20 right-0 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl"></div>

        <div className="max-w-screen-2xl mx-auto px-4 md:px-20">

          {/* HERO SECTION */}
          <div className="text-center mb-20">

            <div
              className="
                inline-block
                px-4
                py-2
                rounded-full
                bg-violet-100
                text-violet-600
                font-semibold
                mb-6
              "
            >
              📚 About BookStore
            </div>

            <h1
              className="
                text-5xl
                md:text-7xl
                font-extrabold
                leading-tight
              "
            >
              Empowering Readers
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
                Through Knowledge
              </span>
            </h1>

            <p
              className="
                mt-8
                max-w-3xl
                mx-auto
                text-lg
                text-gray-500
                leading-relaxed
              "
            >
              BookStore is built for learners,
              readers, students, and professionals
              who believe that knowledge changes lives.
              We provide an easy and modern platform
              to discover valuable books and resources.
            </p>

          </div>

          {/* MAIN GRID */}
          <div className="grid lg:grid-cols-2 gap-10">

            {/* WHO WE ARE */}
            <div
              className="
                bg-base-100
                rounded-3xl
                border
                border-base-300
                shadow-xl
                p-10
                hover:-translate-y-2
                transition-all
              "
            >
              <div className="text-5xl mb-5">
                🌍
              </div>

              <h2
                className="
                  text-3xl
                  font-bold
                  mb-5
                "
              >
                Who We Are
              </h2>

              <p
                className="
                  text-gray-500
                  leading-relaxed
                  mb-5
                "
              >
                BookStore is an online destination
                created for book lovers and lifelong
                learners. We believe every great idea
                starts with knowledge.
              </p>

              <p
                className="
                  text-gray-500
                  leading-relaxed
                "
              >
                Whether you're searching for technical
                books, academic resources, personal
                development content, or inspiring stories,
                our goal is to make discovery simple
                and enjoyable.
              </p>
            </div>

            {/* WHAT WE OFFER */}
            <div
              className="
                rounded-3xl
                p-10
                text-white
                bg-gradient-to-br
                from-violet-600
                via-purple-600
                to-pink-500
                shadow-xl
                hover:-translate-y-2
                transition-all
              "
            >
              <div className="text-5xl mb-5">
                🚀
              </div>

              <h2
                className="
                  text-3xl
                  font-bold
                  mb-6
                "
              >
                What We Offer
              </h2>

              <ul className="space-y-4 text-lg">

                <li>
                  📚 Large collection of books
                  and learning resources
                </li>

                <li>
                  🔐 Secure authentication
                  and account management
                </li>

                <li>
                  🌙 Dark and light mode support
                </li>

                <li>
                  ⚡ Fast browsing experience
                </li>

                <li>
                  🛒 Shopping cart and checkout
                  functionality
                </li>

                <li>
                  🎓 Educational and professional
                  content
                </li>

              </ul>
            </div>

          </div>

          {/* STATS */}
          <div className="grid md:grid-cols-3 gap-8 mt-20">

            <div
              className="
                bg-base-100
                rounded-3xl
                shadow-lg
                border
                border-base-300
                p-8
                text-center
              "
            >
              <h3
                className="
                  text-5xl
                  font-extrabold
                  text-violet-600
                "
              >
                5000+
              </h3>

              <p className="mt-3 text-gray-500">
                Books Available
              </p>
            </div>

            <div
              className="
                bg-base-100
                rounded-3xl
                shadow-lg
                border
                border-base-300
                p-8
                text-center
              "
            >
              <h3
                className="
                  text-5xl
                  font-extrabold
                  text-pink-500
                "
              >
                10K+
              </h3>

              <p className="mt-3 text-gray-500">
                Active Readers
              </p>
            </div>

            <div
              className="
                bg-base-100
                rounded-3xl
                shadow-lg
                border
                border-base-300
                p-8
                text-center
              "
            >
              <h3
                className="
                  text-5xl
                  font-extrabold
                  text-purple-600
                "
              >
                24/7
              </h3>

              <p className="mt-3 text-gray-500">
                Platform Availability
              </p>
            </div>

          </div>

          {/* MISSION */}
          <div className="mt-20">

            <div
              className="
                bg-base-100
                rounded-3xl
                border
                border-base-300
                shadow-xl
                p-10
                text-center
              "
            >
              <div className="text-6xl mb-5">
                🎯
              </div>

              <h2
                className="
                  text-4xl
                  font-bold
                  mb-6
                "
              >
                Our Mission
              </h2>

              <p
                className="
                  max-w-4xl
                  mx-auto
                  text-lg
                  text-gray-500
                  leading-relaxed
                "
              >
                Our mission is to make learning
                accessible to everyone by providing
                a beautiful and user-friendly platform
                where readers can discover books,
                develop skills, and grow through knowledge.
              </p>
            </div>
            {/* WHY CHOOSE US */}
<div className="mt-20">

  <h2 className="text-4xl font-bold text-center mb-12">
    Why Choose Us
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="bg-base-100 rounded-3xl p-8 shadow-lg border">
      <div className="text-5xl mb-4">⚡</div>

      <h3 className="text-2xl font-bold mb-3">
        Fast Experience
      </h3>

      <p className="text-gray-500">
        Optimized interface with quick browsing
        and seamless navigation.
      </p>
    </div>

    <div className="bg-base-100 rounded-3xl p-8 shadow-lg border">
      <div className="text-5xl mb-4">🔒</div>

      <h3 className="text-2xl font-bold mb-3">
        Secure Platform
      </h3>

      <p className="text-gray-500">
        JWT authentication and protected routes
        keep user accounts secure.
      </p>
    </div>

    <div className="bg-base-100 rounded-3xl p-8 shadow-lg border">
      <div className="text-5xl mb-4">📚</div>

      <h3 className="text-2xl font-bold mb-3">
        Large Collection
      </h3>

      <p className="text-gray-500">
        Explore free and premium books across
        multiple categories.
      </p>
    </div>

  </div>
</div>
{/* TECHNOLOGY STACK */}
<div className="mt-24">

  <h2 className="text-4xl font-bold text-center mb-12">
    Technologies Used
  </h2>

  <div className="flex flex-wrap justify-center gap-4">

    <span className="badge badge-lg badge-primary p-5">
      React.js
    </span>

    <span className="badge badge-lg badge-secondary p-5">
      Node.js
    </span>

    <span className="badge badge-lg badge-accent p-5">
      Express.js
    </span>

    <span className="badge badge-lg badge-success p-5">
      MongoDB
    </span>

    <span className="badge badge-lg badge-warning p-5">
      JWT Auth
    </span>

    <span className="badge badge-lg badge-info p-5">
      Tailwind CSS
    </span>

  </div>
</div>
{/* CALL TO ACTION */}
<div className="mt-24">

  <div
    className="
      rounded-3xl
      p-12
      text-center
      text-white
      bg-gradient-to-r
      from-violet-600
      via-purple-600
      to-pink-500
      shadow-2xl
    "
  >

    <h2 className="text-4xl font-bold mb-5">
      Start Reading Today
    </h2>

    <p className="max-w-2xl mx-auto mb-8 text-lg">
      Join thousands of readers and explore
      books that inspire growth, knowledge,
      and success.
    </p>

    <button
      className="
        px-8
        py-4
        rounded-xl
        bg-white
        text-violet-600
        font-bold
        hover:scale-105
        transition-all
      "
    >
      Explore Books
    </button>

  </div>
</div>

          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default About;