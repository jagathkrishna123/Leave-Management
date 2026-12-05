import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: "",
    password: ""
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

      const response = await axios.post(
        "http://localhost:4000/api/auth/login",
        formData
      )

      if (response.data.success) {

        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        )

        if (response.data.user.role === "admin") {

          navigate("/admin")

        } else {

          navigate("/employee")
        }

      } else {

        alert(response.data.message)
      }

    } catch (error) {

      console.log(error)
    }
  }

  return (

<div className="min-h-screen flex justify-center items-center bg-slate-100 px-4">

  <form
    onSubmit={handleSubmit}
    className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
  >

    <div className="text-center mb-8">

      <h1 className="text-3xl font-bold text-gray-800">
        Welcome Back
      </h1>

      <p className="text-gray-500 mt-2">
        Login to your account
      </p>

    </div>

    <div className="mb-5">

      <label className="block text-sm font-medium text-gray-700 mb-2">
        Email Address
      </label>

      <input
        type="email"
        name="email"
        placeholder="Enter your email"
        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
        onChange={handleChange}
      />

    </div>

    <div className="mb-6">

      <label className="block text-sm font-medium text-gray-700 mb-2">
        Password
      </label>

      <input
        type="password"
        name="password"
        placeholder="Enter your password"
        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
        onChange={handleChange}
      />

    </div>

    <button
      type="submit"
      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-md"
    >
      Login
    </button>

    <p className="text-center text-sm text-gray-400 mt-6">
      Secure Employee Management System
    </p>

  </form>

</div>

  )
}

export default Login