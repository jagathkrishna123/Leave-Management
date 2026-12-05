import React from "react";
import axios from "axios";
import { useEffect, useState } from "react";

const EmployeeDashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [leaves, setLeaves] = useState([]);

  const fetchLeaves = async () => {
    try {
      const response = await axios.get(
        `http://localhost:4000/api/leaves/employee/${user._id}`,
      );

      setLeaves(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const totalLeaves = leaves.length;

  const approvedLeaves = leaves.filter(
    (leave) => leave.status === "Approved",
  ).length;

  const pendingLeaves = leaves.filter(
    (leave) => leave.status === "Pending",
  ).length;

  const rejectedLeaves = leaves.filter(
    (leave) => leave.status === "Rejected",
  ).length;
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Welcome, {user.name}
        </h1>
        <p className="text-gray-500">
          Department:{" "}
          <span className="font-medium text-blue-600">{user.department}</span>
        </p>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="bg-white border border-gray-100 p-5 rounded-xl shadow-sm">
          <h2 className="text-sm font-medium text-gray-500">Total Leaves</h2>
          <p className="text-3xl font-bold text-blue-600 mt-3">{totalLeaves}</p>
        </div>

        <div className="bg-white border border-gray-100 p-5 rounded-xl shadow-sm">
          <h2 className="text-sm font-medium text-gray-500">Approved</h2>
          <p className="text-3xl font-bold text-green-600 mt-3">
            {approvedLeaves}
          </p>
        </div>

        <div className="bg-white border border-gray-100 p-5 rounded-xl shadow-sm">
          <h2 className="text-sm font-medium text-gray-500">Pending</h2>
          <p className="text-3xl font-bold text-yellow-600 mt-3">
            {pendingLeaves}
          </p>
        </div>

        <div className="bg-white border border-gray-100 p-5 rounded-xl shadow-sm">
          <h2 className="text-sm font-medium text-gray-500">Rejected</h2>
          <p className="text-3xl font-bold text-red-600 mt-3">
            {rejectedLeaves}
          </p>
        </div>
      </div>

      {/* Recent Leaves */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">
            Recent Leave Requests
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Your latest leave applications
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm">
                <th className="p-4 font-semibold">Type</th>
                <th className="p-4 font-semibold">From</th>
                <th className="p-4 font-semibold">To</th>
                <th className="p-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody>
              {leaves.slice(0, 5).map((leave) => (
                <tr
                  key={leave._id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition"
                >
                  <td className="p-4 font-medium text-gray-700">
                    {leave.leaveType}
                  </td>

                  <td className="p-4 text-gray-600 text-sm">
                    {new Date(leave.fromDate).toLocaleDateString()}
                  </td>

                  <td className="p-4 text-gray-600 text-sm">
                    {new Date(leave.toDate).toLocaleDateString()}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        leave.status === "Approved"
                          ? "bg-green-50 text-green-700"
                          : leave.status === "Rejected"
                            ? "bg-red-50 text-red-700"
                            : "bg-yellow-50 text-yellow-700"
                      }`}
                    >
                      {leave.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
