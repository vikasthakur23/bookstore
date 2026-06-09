import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import toast from "react-hot-toast";

function CreateBook() {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    title: "",
    image: "",
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:3001/book/create",
        formData
      );

      setMessage("Book created successfully!");

      toast.success("Book created successfully!");

      setFormData({
        name: "",
        price: "",
        category: "",
        title: "",
        image: "",
      });
    } catch (error) {
      console.error(error);

      setMessage("Failed to create book.");

      toast.error("Failed to create book.");
    }
  };

  return (
    <>
      <Navbar />

      {/* Background Effects */}
      <div className="fixed top-20 left-0 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="fixed bottom-20 right-0 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="min-h-screen flex items-center justify-center px-4 py-28">

        <div
          className="
            w-full
            max-w-3xl
            bg-base-100
            border
            border-base-300
            rounded-3xl
            shadow-2xl
            p-8
            md:p-10
          "
        >

          {/* HEADER */}
          <div className="text-center mb-10">

            <span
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
              📚 Admin Book Manager
            </span>

            <h1
              className="
                text-4xl
                md:text-5xl
                font-extrabold
              "
            >
              Create New

              <span
                className="
                  block
                  bg-gradient-to-r
                  from-violet-600
                  to-pink-500
                  bg-clip-text
                  text-transparent
                "
              >
                Book Entry
              </span>
            </h1>

            <p className="mt-4 text-gray-500">
              Add books to your collection and
              make them available for readers.
            </p>

          </div>

          {/* SUCCESS / ERROR MESSAGE */}
          {message && (
            <div
              className="
                mb-6
                p-4
                rounded-xl
                text-center
                bg-green-50
                border
                border-green-200
                text-green-700
              "
            >
              {message}
            </div>
          )}

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* BOOK NAME */}
            <div>

              <label className="font-semibold block mb-2">
                Book Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter book name"
                className="input input-bordered w-full rounded-xl"
                required
              />

            </div>

            {/* PRICE + CATEGORY */}
            <div className="grid md:grid-cols-2 gap-5">

              <div>

                <label className="font-semibold block mb-2">
                  Price
                </label>

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Enter price"
                  className="input input-bordered w-full rounded-xl"
                  required
                />

              </div>

              <div>

                <label className="font-semibold block mb-2">
                  Category
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="select select-bordered w-full rounded-xl"
                  required
                >
                  <option value="">
                    Select Category
                  </option>

                  <option value="Free">
                    Free
                  </option>

                  <option value="Programming">
                    Programming
                  </option>

                  <option value="Technology">
                    Technology
                  </option>

                  <option value="Motivation">
                    Motivation
                  </option>

                  <option value="Finance">
                    Finance
                  </option>

                  <option value="Education">
                    Education
                  </option>
                </select>

              </div>

            </div>

            {/* TITLE */}
            <div>

              <label className="font-semibold block mb-2">
                Description
              </label>

              <textarea
                rows="4"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter book description"
                className="textarea textarea-bordered w-full rounded-xl"
                required
              />

            </div>

            {/* IMAGE URL */}
            <div>

              <label className="font-semibold block mb-2">
                Cover Image URL
              </label>

              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="Paste image URL"
                className="input input-bordered w-full rounded-xl"
                required
              />

            </div>

            {/* IMAGE PREVIEW */}
            {formData.image && (
              <div className="flex justify-center">

                <img
                  src={formData.image}
                  alt="Preview"
                  className="
                    h-52
                    rounded-2xl
                    shadow-lg
                    border
                    object-cover
                  "
                  onError={(e) => {
                    e.target.style.display =
                      "none";
                  }}
                />

              </div>
            )}

            {/* SECURITY BOX */}
            <div
              className="
                bg-blue-50
                border
                border-blue-200
                text-blue-700
                p-4
                rounded-xl
                text-sm
              "
            >
              ℹ️ Books created here will be added
              directly to your store inventory.
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="
                w-full
                py-4
                rounded-2xl
                text-white
                font-bold
                text-lg
                bg-gradient-to-r
                from-violet-600
                to-pink-500
                hover:scale-[1.02]
                hover:shadow-2xl
                transition-all
                duration-300
              "
            >
              Create Book →
            </button>

          </form>

        </div>
      </div>
    </>
  );
}

export default CreateBook;