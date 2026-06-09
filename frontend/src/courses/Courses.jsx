import React from "react";
import Navbar from "../components/Navbar";
import Course from "../components/Course";
import Footer from "../components/Footer";

function Courses() {
  return (
    <div className="min-h-screen">

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="pt-24 md:pt-32">
        <Course />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Courses;