import express from "express";

import {getEmployees,getEmployee, updateEmployee, deleteEmployee, addEmployee} from "../controllers/employeeController.js";
import upload from "../middlewares/upload.js";

const router = express.Router()

// router.post("/add", addEmployee)

router.get("/", getEmployees)

router.get("/:id", getEmployee)

router.put("/update/:id", updateEmployee)

router.delete("/delete/:id", deleteEmployee)

router.post("/add", upload.single("image"),addEmployee);

export default router