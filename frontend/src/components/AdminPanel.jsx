import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function AdminPanel() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3001/user/users"
        );

        setUsers(response.data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch users");
      }
    };

    fetchUsers();
  }, []);

  const handleDelete = async (userId) => {
    try {
      await axios.delete(
        `http://localhost:3001/user/delete/${userId}`
      );

      setUsers(
        users.filter(
          (user) => user._id !== userId
        )
      );

      toast.success(
        "User deleted successfully"
      );
    } catch (error) {
      toast.error(
        "Failed to delete user"
      );
    }
  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <>
      <Navbar />

      <div className="relative min-h-screen pt-28 pb-16 px-4">

        {/* Background Effects */}
        <div className="absolute top-20 left-0 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-20 right-0 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto">

          {/* HEADER */}
          <div className="mb-12">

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
              ⚙️ Admin Panel
            </span>

            <h1
              className="
                text-4xl
                md:text-6xl
                font-extrabold
              "
            >
              Dashboard
            </h1>

            <p className="mt-3 text-gray-500 text-lg">
              Manage users and platform content
              from one place.
            </p>

          </div>

          {/* STATS */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">

            <div
              className="
                bg-base-100
                rounded-3xl
                border
                border-base-300
                shadow-lg
                p-8
              "
            >
              <h3 className="text-4xl font-bold text-violet-600">
                {users.length}
              </h3>

              <p className="text-gray-500 mt-2">
                Registered Users
              </p>
            </div>

            <div
              className="
                bg-base-100
                rounded-3xl
                border
                border-base-300
                shadow-lg
                p-8
              "
            >
              <h3 className="text-4xl font-bold text-green-600">
                Active
              </h3>

              <p className="text-gray-500 mt-2">
                System Status
              </p>
            </div>

            <div
              className="
                bg-base-100
                rounded-3xl
                border
                border-base-300
                shadow-lg
                p-8
              "
            >
              <button
                onClick={() =>
                  navigate("/create")
                }
                className="
                  w-full
                  py-3
                  rounded-xl
                  text-white
                  font-semibold
                  bg-gradient-to-r
                  from-violet-600
                  to-pink-500
                  hover:scale-105
                  transition-all
                "
              >
                + Create New Book
              </button>
            </div>

          </div>

          {/* ADMIN CARD */}
          <div
            className="
              bg-base-100
              rounded-3xl
              border
              border-base-300
              shadow-xl
              p-8
              mb-10
            "
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">

              <div>
                <h2 className="text-2xl font-bold">
                  Administrator
                </h2>

                <p className="text-gray-500 mt-2">
                  Manage users, books,
                  and platform settings.
                </p>
              </div>

              <div
                className="
                  px-5
                  py-3
                  rounded-2xl
                  bg-green-100
                  text-green-700
                  font-semibold
                "
              >
                ● Online
              </div>

            </div>
          </div>

          {/* USERS TABLE */}
          <div
            className="
              bg-base-100
              rounded-3xl
              border
              border-base-300
              shadow-xl
              overflow-hidden
            "
          >

            <div className="p-6 border-b">

              <h2 className="text-2xl font-bold">
                Users Management
              </h2>

              <p className="text-gray-500 mt-2">
                View and manage all registered users.
              </p>

            </div>

            <div className="overflow-x-auto">

              <table className="table">

                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th className="text-center">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>

                  {users.length > 0 ? (

                    users.map((user) => (
                      <tr
                        key={user._id}
                        className="hover"
                      >
                        <td className="font-medium">
                          {user.fullname}
                        </td>

                        <td>
                          {user.email}
                        </td>

                        <td className="text-center">

                          <button
                            onClick={() =>
                              handleDelete(
                                user._id
                              )
                            }
                            className="
                              px-4
                              py-2
                              rounded-xl
                              bg-red-500
                              text-white
                              hover:bg-red-600
                              transition
                            "
                          >
                            Delete
                          </button>

                        </td>
                      </tr>
                    ))

                  ) : (

                    <tr>
                      <td
                        colSpan="3"
                        className="
                          text-center
                          py-12
                          text-gray-500
                        "
                      >
                        No users found.
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default AdminPanel;