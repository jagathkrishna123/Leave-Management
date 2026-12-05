import axios from "axios";
import { useEffect, useState } from "react";
import {
  Users,
  CalendarDays,
  CheckCircle,
  Clock,
  XCircle,
  ClipboardList
} from "lucide-react";

const AdminDashboard = () => {

  const [employees, setEmployees] = useState([])
  const [leaves, setLeaves] = useState([])

  // Fetch Employees
  const fetchEmployees = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4000/api/employees"
      )
      setEmployees(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  // Fetch Leaves
  const fetchLeaves = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4000/api/leaves"
      )
      setLeaves(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchEmployees()
    fetchLeaves()
  }, [])

  // Counts
  const totalEmployees = employees.length
  const totalLeaves = leaves.length

  const approvedLeaves = leaves.filter(
    leave => leave.status === "Approved"
  ).length

  const pendingLeaves = leaves.filter(
    leave => leave.status === "Pending"
  ).length

  const rejectedLeaves = leaves.filter(
    leave => leave.status === "Rejected"
  ).length

  return (

    <div className="space-y-8">

      {/* Heading */}

      <div>
        <p className="text-sm font-medium text-blue-600 mb-2">
          OVERVIEW
        </p>

        <h1 className="text-3xl font-bold text-gray-800">
          Admin Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome back! Here's what's happening with your organization.
        </p>
      </div>


      {/* Statistics Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5">

        {/* Total Employees */}

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">

            <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
              <Users size={24} />
            </div>

            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              Employees
            </span>

          </div>

          <h2 className="text-sm text-gray-500 mt-5">
            Total Employees
          </h2>

          <p className="text-3xl font-bold text-gray-800 mt-1">
            {totalEmployees}
          </p>
        </div>


        {/* Total Leaves */}

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">

            <div className="bg-emerald-50 text-emerald-600 p-3 rounded-xl">
              <CalendarDays size={24} />
            </div>

            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
              Requests
            </span>

          </div>

          <h2 className="text-sm text-gray-500 mt-5">
            Total Leaves
          </h2>

          <p className="text-3xl font-bold text-gray-800 mt-1">
            {totalLeaves}
          </p>
        </div>


        {/* Approved Leaves */}

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">

            <div className="bg-purple-50 text-purple-600 p-3 rounded-xl">
              <CheckCircle size={24} />
            </div>

            <span className="text-xs font-medium text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
              Completed
            </span>

          </div>

          <h2 className="text-sm text-gray-500 mt-5">
            Approved Leaves
          </h2>

          <p className="text-3xl font-bold text-gray-800 mt-1">
            {approvedLeaves}
          </p>
        </div>


        {/* Pending Leaves */}

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">

            <div className="bg-amber-50 text-amber-600 p-3 rounded-xl">
              <Clock size={24} />
            </div>

            <span className="text-xs font-medium text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
              Waiting
            </span>

          </div>

          <h2 className="text-sm text-gray-500 mt-5">
            Pending Leaves
          </h2>

          <p className="text-3xl font-bold text-gray-800 mt-1">
            {pendingLeaves}
          </p>
        </div>


        {/* Rejected Leaves */}

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between">

            <div className="bg-red-50 text-red-600 p-3 rounded-xl">
              <XCircle size={24} />
            </div>

            <span className="text-xs font-medium text-red-600 bg-red-50 px-3 py-1 rounded-full">
              Declined
            </span>

          </div>

          <h2 className="text-sm text-gray-500 mt-5">
            Rejected Leaves
          </h2>

          <p className="text-3xl font-bold text-gray-800 mt-1">
            {rejectedLeaves}
          </p>
        </div>

      </div>


      {/* Recent Leave Requests */}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

        {/* Table Heading */}

        <div className="p-6 border-b border-gray-100 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
              <ClipboardList size={22} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-800">
                Recent Leave Requests
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Latest employee leave applications
              </p>
            </div>

          </div>

          <span className="text-sm font-medium text-gray-500 bg-gray-100 px-4 py-2 rounded-lg">
            {totalLeaves} Total
          </span>

        </div>


        {/* Table */}

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead>

              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">

                <th className="px-6 py-4 font-semibold">
                  Employee
                </th>

                <th className="px-6 py-4 font-semibold">
                  Leave Type
                </th>

                <th className="px-6 py-4 font-semibold">
                  From Date
                </th>

                <th className="px-6 py-4 font-semibold">
                  To Date
                </th>

                <th className="px-6 py-4 font-semibold text-center">
                  Status
                </th>

              </tr>

            </thead>


            <tbody>

              {
                leaves.slice(0, 5).map((leave) => (

                  <tr
                    key={leave._id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                  >

                    <td className="px-6 py-5">

                      <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                          {leave.employeeId?.name?.charAt(0).toUpperCase()}
                        </div>

                        <span className="font-semibold text-gray-800">
                          {leave.employeeId?.name}
                        </span>

                      </div>

                    </td>


                    <td className="px-6 py-5">

                      <span className="text-sm text-gray-600 font-medium">
                        {leave.leaveType}
                      </span>

                    </td>


                    <td className="px-6 py-5 text-sm text-gray-600">
                      {new Date(leave.fromDate).toLocaleDateString()}
                    </td>


                    <td className="px-6 py-5 text-sm text-gray-600">
                      {new Date(leave.toDate).toLocaleDateString()}
                    </td>


                    <td className="px-6 py-5 text-center">

                      <span
                        className={`
                          inline-flex items-center gap-2
                          px-3 py-1.5 rounded-full text-xs font-semibold

                          ${leave.status === "Approved"
                            ? "bg-green-50 text-green-700"
                            : leave.status === "Rejected"
                            ? "bg-red-50 text-red-700"
                            : "bg-amber-50 text-amber-700"
                          }
                        `}
                      >

                        <span className={`w-1.5 h-1.5 rounded-full ${
                          leave.status === "Approved"
                            ? "bg-green-600"
                            : leave.status === "Rejected"
                            ? "bg-red-600"
                            : "bg-amber-500"
                        }`}></span>

                        {leave.status}

                      </span>

                    </td>

                  </tr>

                ))
              }

            </tbody>

          </table>

          {leaves.length === 0 && (
            <div className="py-16 text-center">
              <ClipboardList
                size={40}
                className="mx-auto text-gray-300 mb-3"
              />
              <p className="text-gray-500 font-medium">
                No leave requests found
              </p>
              <p className="text-sm text-gray-400 mt-1">
                Leave applications will appear here.
              </p>
            </div>
          )}

        </div>

      </div>

    </div>
  )
}

export default AdminDashboard