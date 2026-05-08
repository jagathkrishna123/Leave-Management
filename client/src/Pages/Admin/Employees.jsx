import React from 'react'

 import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Employees = () => {

   const [employees, setEmployees] = useState([])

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

  useEffect(() => {
    fetchEmployees()
  }, [])

  const deleteEmployee = async (id) => {

    try {

      await axios.delete(
        `http://localhost:4000/api/employees/delete/${id}`
      )

      fetchEmployees()

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div>

      <div className="flex justify-between mb-5">

        <h1 className="text-3xl font-bold">
          Employees
        </h1>

        <Link
          to="/admin/add-employee"
          className="bg-blue-600 text-white px-4 py-2"
        >
          Add Employee
        </Link>

      </div>

      <table className="w-full bg-white">

        <thead>

          <tr className="bg-gray-200">

            <th className="p-3">Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {
            employees.map((employee) => (

              <tr key={employee._id} className="text-center border-b">

                <td className="p-3">
                  {employee.name}
                </td>

                <td>
                  {employee.email}
                </td>

                <td>
                  {employee.department}
                </td>

                <td className="space-x-3">

                  <Link
                    to={`/admin/edit-employee/${employee._id}`}
                    className="bg-yellow-500 px-3 py-1 text-white"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteEmployee(employee._id)}
                    className="bg-red-600 px-3 py-1 text-white"
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))
          }

        </tbody>

      </table>

    </div>
  )
}

export default Employees