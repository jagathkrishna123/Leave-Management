import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({

  // Employee Name
  name: {
    type: String,
    required: true
  },

  // Employee Email
  email: {
    type: String,
    required: true,
    unique: true
  },

  // Employee Password
  password: {
    type: String,
    required: true
  },

  // Employee Phone Number
  phone: {
    type: String,
    required: true
  },

  // Employee Department
  department: {
    type: String,

    enum: [
      "HR",
      "Marketing",
      "Sales",
      "IT",
      "Design"
    ],

    required: true
  },

  // Employee Join Date
  joinDate: {
    type: Date,
    required: true
  },

  // Employee Salary
  salary: {
    type: Number,
    required: true
  },

  image: {
  type: String
},

  // User Role
  // admin or employee
  role: {
    type: String,
    default: "employee"
  }

},
{
  // Automatically adds:
  // createdAt
  // updatedAt
  timestamps: true
})

const Employee = mongoose.model(
  "Employee",
  employeeSchema
)

export default Employee