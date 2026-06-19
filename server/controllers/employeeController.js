import Employee from "../models/Employee.js"
import bcrypt from "bcrypt"

export const addEmployee = async (req, res) => {

  try {

     // hash password
    const hashedPassword = await bcrypt.hash(req.body.password, 10)


    const employee = await Employee.create({
      ...req.body,
      password: hashedPassword,
      image: req.file
        ? req.file.filename
        : ""
    })

    res.json({
      success: true,
      employee
    })

  } catch (error) {
    console.log(error)

    res.json({
      success: false,
      message: "Something went wrong"
    })
  }
}

export const getEmployees = async (req, res) => {

  try {

    const employees = await Employee.find({     // this line updated coz admin is displyed in the employees list , now it only fetch employees { role: "employee"}
  role: "employee"
})

    res.json(employees)

  } catch (error) {
    console.log(error)
  }
}
//find() method is used to retrieve documents from a MongoDB that match a given condition


export const getEmployee = async (req, res) => {

  try {

    const employee = await Employee.findById(req.params.id)

    res.json(employee)

  } catch (error) {
    console.log(error)
  }
}

export const updateEmployee = async (req, res) => {

  try {

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // tells to Return the UPDATED document instead of the OLD document.
    )

    res.json(employee)

  } catch (error) {
    console.log(error)
  }
}

export const deleteEmployee = async (req, res) => {

  try {

    await Employee.findByIdAndDelete(req.params.id)

    res.json({
      success: true,
      message: "Employee deleted"
    })

  } catch (error) {
    console.log(error)
  }
}


