import React from 'react'
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddEmployee = () => {

      const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    department: "",
    joinDate: "",
    salary: ""
  })

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      await axios.post(
        "http://localhost:4000/api/employees/add",
        formData
      )

      navigate("/admin/admin-employee")

    } catch (error) {
      console.log(error)
    }
  }
  return (
     <div className="bg-white p-6 rounded shadow">

      <h1 className="text-3xl font-bold mb-6">
        Add Employee
      </h1>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-2 gap-5"
      >

        <input
          type="text"
          name="name"
          placeholder="Name"
          className="border p-2"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="border p-2"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="border p-2"
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          className="border p-2"
          onChange={handleChange}
        />

        <select
          name="department"
          className="border p-2"
          onChange={handleChange}
        >

          <option value="">
            Select Department
          </option>

          <option value="HR">HR</option>
          <option value="Marketing">Marketing</option>
          <option value="Sales">Sales</option>
          <option value="IT">IT</option>
          <option value="Design">Design</option>

        </select>

        <input
          type="date"
          name="joinDate"
          className="border p-2"
          onChange={handleChange}
        />

        <input
          type="number"
          name="salary"
          placeholder="Salary"
          className="border p-2"
          onChange={handleChange}
        />

        <button className="bg-blue-600 text-white py-2">
          Add Employee
        </button>

      </form>

    </div>
  )
}

export default AddEmployee