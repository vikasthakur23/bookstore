import React, { useEffect, useState } from "react";
import axios from "axios";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Cards from "./Cards";

function Freebook() {
  const [book, setBook] = useState([]);

  useEffect(() => {
    const getBook = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3001/book/"
        );

        setBook(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    getBook();
  }, []);

  const filterData = book.filter(
    (data) =>
      data.category?.toLowerCase() === "free"
  );

  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },

      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section className="py-20">

      <div className="max-w-screen-2xl mx-auto px-4 md:px-20">

        {/* SECTION HEADER */}
        <div className="text-center mb-12">

          <span
            className="
              inline-block
              px-4
              py-2
              rounded-full
              bg-violet-100
              text-violet-600
              font-semibold
              text-sm
            "
          >
            Free Collection
          </span>

          <h2
            className="
              mt-4
              text-3xl
              md:text-5xl
              font-extrabold
            "
          >
            Explore Our
            <span
              className="
                bg-gradient-to-r
                from-violet-600
                via-purple-600
                to-pink-500
                bg-clip-text
                text-transparent
              "
            >
              {" "}Free Books
            </span>
          </h2>

          <p
            className="
              mt-5
              max-w-3xl
              mx-auto
              text-gray-500
              dark:text-gray-400
              text-lg
            "
          >
            Start reading without spending a rupee.
            Browse our collection of free books,
            educational resources, and premium samples
            carefully selected for readers and students.
          </p>

        </div>

        {/* BOOK COUNT */}
        <div
          className="
            flex
            justify-center
            mb-8
          "
        >
          <div
            className="
              bg-base-100
              shadow-md
              border
              border-base-300
              rounded-2xl
              px-6
              py-3
            "
          >
            <span className="font-semibold">
              📚 {filterData.length} Free Books Available
            </span>
          </div>
        </div>

        {/* SLIDER */}
        <div
          className="
            bg-base-100
            rounded-3xl
            p-4
            md:p-8
            shadow-lg
            border
            border-base-300
          "
        >
          <Slider {...settings}>
            {filterData.map((item) => (
              <Cards
                item={item}
                key={item._id}
              />
            ))}
          </Slider>
        </div>

      </div>
    </section>
  );
}

export default Freebook;