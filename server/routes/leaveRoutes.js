import express from "express";

import { applyLeave, getAllLeaves, getEmployeeLeaves, updateLeaveStatus} from "../controllers/leaveController.js";

const router = express.Router()

    router.post("/apply", applyLeave)

    router.get("/", getAllLeaves)

    router.get("/employee/:id", getEmployeeLeaves)

    router.put("/status/:id", updateLeaveStatus)

export default router