import React, { useState } from 'react'
import axios from "axios";

const ApplyLeave = () => {

    const user = JSON.parse(localStorage.getItem("user"))
  
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    employeeId: user._id,
    leaveType: "",
    fromDate: "",
    toDate: "",
    reason: ""
  })

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

const handleSubmit = async (e) => {

  e.preventDefault()

  if (loading) return

  try {

    setLoading(true)

    await axios.post(
      "http://localhost:4000/api/leaves/apply",
      formData
    )

    alert("Leave Applied")
    // clear state after submitting leave data
    setFormData({
      employeeId: user._id,
      leaveType: "",
      fromDate: "",
      toDate: "",
      reason: ""
})

  } catch (error) {
    console.log(error)
  } finally {
    setLoading(false)
  }
}
  return (
<div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 max-w-xl">

 <h1 className="text-2xl font-bold mb-6 text-gray-800">     Apply Leave </h1>

<form onSubmit={handleSubmit} className="flex flex-col gap-4">

<select name="leaveType" onChange={handleChange} required className="border border-gray-300 rounded-lg p-3 outline-blue-500">
  <option value="">Select Leave Type</option>
  <option value="Sick">Sick</option>
  <option value="Casual">Casual</option>
</select>

<div className="grid grid-cols-2 gap-3">
  <input type="date" name="fromDate" onChange={handleChange} required className="border border-gray-300 rounded-lg p-3 outline-blue-500" />
  <input type="date" name="toDate" onChange={handleChange} required className="border border-gray-300 rounded-lg p-3 outline-blue-500" />
</div>

<textarea name="reason" placeholder="Reason for leave" onChange={handleChange} required rows="3" className="border border-gray-300 rounded-lg p-3 outline-blue-500 resize-none" />

<button
  type="submit"
  disabled={loading}
  className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition"
>
  {loading ? "Submitting..." : "Submit Leave"}
</button>

</form>

</div>

  )
}

export default ApplyLeave