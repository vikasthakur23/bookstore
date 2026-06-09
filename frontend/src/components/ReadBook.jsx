import React, { useState } from "react";
import {
  useParams,
  Link,
  Navigate,
} from "react-router-dom";

import {
  Document,
  Page,
  pdfjs,
} from "react-pdf";

import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

import books from "../books.json";
import Navbar from "./Navbar";

import { useAuth } from "../context/AuthProvider";

pdfjs.GlobalWorkerOptions.workerSrc =
  pdfWorker;

function ReadBook() {
  const { id } = useParams();

  const { authUser, loading } =
    useAuth();

  // WAIT UNTIL AUTH CHECK COMPLETES
  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  // USER NOT LOGGED IN
  if (!authUser) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  const [numPages, setNumPages] =
    useState(null);

  const [pageNumber, setPageNumber] =
    useState(1);

  const [scale, setScale] =
    useState(1.2);

  const book = books.find(
    (b) => b.id === Number(id)
  );

  const onDocumentLoadSuccess = ({
    numPages,
  }) => {
    setNumPages(numPages);
  };

  if (!book) {
    return (
      <>
        <Navbar />

        <div className="min-h-screen flex items-center justify-center">

          <div className="text-center">

            <div className="text-8xl mb-6">
              📕
            </div>

            <h1 className="text-4xl font-bold">
              Book Not Found
            </h1>

            <Link
              to="/course"
              className="
                mt-6
                inline-block
                px-6
                py-3
                rounded-xl
                bg-gradient-to-r
                from-violet-600
                to-pink-500
                text-white
                font-semibold
              "
            >
              Browse Books
            </Link>

          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen pt-28 pb-16 px-4">

        <div className="max-w-screen-xl mx-auto">

          {/* HEADER */}
          <div
            className="
              bg-base-100
              border
              border-base-300
              rounded-3xl
              shadow-xl
              p-6
              mb-8
            "
          >

            <div
              className="
                flex
                flex-col
                lg:flex-row
                justify-between
                gap-6
              "
            >

              <div>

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
                  📖 Reading Mode
                </span>

                <h1
                  className="
                    text-3xl
                    md:text-5xl
                    font-extrabold
                  "
                >
                  {book.name}
                </h1>

                <p className="mt-3 text-gray-500">
                  Enjoy your reading experience.
                </p>

              </div>

              <div
                className="
                  bg-base-200
                  rounded-2xl
                  px-6
                  py-4
                  flex
                  items-center
                  justify-center
                "
              >
                <span className="font-bold">
                  Page {pageNumber}
                  {numPages
                    ? ` of ${numPages}`
                    : ""}
                </span>
              </div>

            </div>
          </div>

          {/* TOOLBAR */}
          <div
            className="
              bg-base-100
              border
              border-base-300
              rounded-3xl
              shadow-lg
              p-4
              mb-8
            "
          >

            <div
              className="
                flex
                flex-wrap
                gap-3
                justify-center
              "
            >

              <button
                disabled={pageNumber <= 1}
                onClick={() =>
                  setPageNumber(
                    pageNumber - 1
                  )
                }
                className="btn rounded-xl"
              >
                ⬅ Previous
              </button>

              <button
                disabled={
                  pageNumber >= numPages
                }
                onClick={() =>
                  setPageNumber(
                    pageNumber + 1
                  )
                }
                className="btn rounded-xl"
              >
                Next ➡
              </button>

              <button
                onClick={() =>
                  setScale(
                    Math.max(
                      0.6,
                      scale - 0.2
                    )
                  )
                }
                className="
                  btn
                  btn-error
                  rounded-xl
                "
              >
                ➖ Zoom
              </button>

              <button
                onClick={() =>
                  setScale(
                    Math.min(
                      3,
                      scale + 0.2
                    )
                  )
                }
                className="
                  btn
                  btn-success
                  rounded-xl
                "
              >
                ➕ Zoom
              </button>

              <button
                onClick={() =>
                  setScale(1.2)
                }
                className="
                  btn
                  btn-secondary
                  rounded-xl
                "
              >
                Reset Zoom
              </button>

            </div>

          </div>

          {/* PDF VIEWER */}
          <div
            className="
              bg-base-100
              border
              border-base-300
              rounded-3xl
              shadow-2xl
              p-6
              overflow-auto
            "
          >

            <div className="flex justify-center">

              <Document
                file={book.bookUrl}
                onLoadSuccess={
                  onDocumentLoadSuccess
                }
                loading={
                  <div className="py-20 text-center">
                    <span className="loading loading-spinner loading-lg"></span>

                    <p className="mt-4">
                      Loading PDF...
                    </p>
                  </div>
                }
                onLoadError={(error) =>
                  console.log(error)
                }
              >
                <Page
                  pageNumber={pageNumber}
                  scale={scale}
                />
              </Document>

            </div>

          </div>

        </div>
      </div>
    </>
  );
}

export default ReadBook;