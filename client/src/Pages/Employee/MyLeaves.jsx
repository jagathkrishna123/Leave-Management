
import axios from "axios";
import React, { useEffect, useState } from "react";

const MyLeaves = () => {

      const user = JSON.parse(localStorage.getItem("user"))

  const [leaves, setLeaves] = useState([])

  const fetchLeaves = async () => {

    try {

      const response = await axios.get(
        `http://localhost:4000/api/leaves/employee/${user._id}`
      )

      setLeaves(response.data)

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchLeaves()
  }, [])
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

  <h1 className="text-2xl font-bold mb-6 text-gray-800">
    My Leaves
  </h1>

  <div className="overflow-x-auto">
    <table className="w-full text-sm text-left">

      <thead>
        <tr className="bg-gray-50 text-gray-600 border-b">
          <th className="p-4">Leave Type</th>
          <th className="p-4">From</th>
          <th className="p-4">To</th>
          <th className="p-4">Reason</th>
          <th className="p-4">Status</th>
        </tr>
      </thead>

      <tbody>
        {leaves.map((leave) => (
          <tr
            key={leave._id}
            className="border-b border-gray-100 hover:bg-gray-50 transition"
          >
            <td className="p-4 font-medium text-gray-800">
              {leave.leaveType}
            </td>

            <td className="p-4 text-gray-600">
              {new Date(leave.fromDate).toLocaleDateString()}
            </td>

            <td className="p-4 text-gray-600">
              {new Date(leave.toDate).toLocaleDateString()}
            </td>

            <td className="p-4 text-gray-600">
              {leave.reason}
            </td>

            <td className="p-4">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                leave.status === "Approved"
                  ? "bg-green-100 text-green-700"
                  : leave.status === "Rejected"
                  ? "bg-red-100 text-red-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}>
                {leave.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>

    </table>
  </div>

</div>
  )
}

export default MyLeaves