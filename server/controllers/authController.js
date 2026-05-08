import Employee from "../models/Employee.js"

export const login = async (req, res) => {

  try {

    const { email, password } = req.body

    const user = await Employee.findOne({ email })

    if (!user) {
      return res.json({
        success: false,
        message: "User not found"
      })
    }

    if (user.password !== password) {
      return res.json({
        success: false,
        message: "Wrong password"
      })
    }

    res.json({
      success: true,
      user
    })

  } catch (error) {
    console.log(error)

    res.json({
      success: false,
      message: "Something went wrong"
    })
  }
}