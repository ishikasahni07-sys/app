import { useEffect, useState } from "react";
import API from "../services/api";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await API.get("/auth/profile", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setUser(res.data);
    };

    fetchProfile();
  }, []);

  if (!user) {
    return (
      <div className="h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>

        <button
          className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
        >
          Logout
        </button>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl"
        >
          <h2 className="text-xl font-semibold mb-4">Profile</h2>

          <div className="space-y-2 text-gray-300">
            <p><span className="text-white font-medium">Name:</span> {user.name}</p>
            <p><span className="text-white font-medium">Email:</span> {user.email}</p>
            <p><span className="text-white font-medium">Mobile:</span> {user.mobile}</p>
            <p><span className="text-white font-medium">Gender:</span> {user.gender}</p>
            <p><span className="text-white font-medium">State:</span> {user.state}</p>
            <p><span className="text-white font-medium">Pincode:</span> {user.pincode}</p>
          </div>
        </motion.div>

        {/* Account Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl"
        >
          <h2 className="text-xl font-semibold mb-4">Account Info</h2>

          <div className="space-y-3 text-gray-300">
            <p>
              <span className="text-white font-medium">Status:</span>{" "}
              <span className="text-green-400">Active</span>
            </p>

            <p>
              <span className="text-white font-medium">User ID:</span>{" "}
              {user._id}
            </p>

            <p>
              <span className="text-white font-medium">Joined:</span>{" "}
              {new Date(user.createdAt).toLocaleDateString()}
            </p>
          </div>
        </motion.div>

      </div>

      {/* Bottom Section */}
      <div className="mt-10 grid md:grid-cols-3 gap-6">

        {/* Card 1 */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-600/20 border border-blue-400/20 rounded-xl p-5"
        >
          <h3 className="text-lg font-semibold">Security</h3>
          <p className="text-sm text-gray-300 mt-2">
            Your account is protected with OTP authentication.
          </p>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-purple-600/20 border border-purple-400/20 rounded-xl p-5"
        >
          <h3 className="text-lg font-semibold">Authentication</h3>
          <p className="text-sm text-gray-300 mt-2">
            JWT-based secure session management enabled.
          </p>
        </motion.div>

        {/* Card 3 */}
        <motion.div
          initial={{ opacity: 0, y: 120 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-600/20 border border-green-400/20 rounded-xl p-5"
        >
          <h3 className="text-lg font-semibold">System</h3>
          <p className="text-sm text-gray-300 mt-2">
            MERN stack architecture running smoothly.
          </p>
        </motion.div>

      </div>

    </div>
  );
}