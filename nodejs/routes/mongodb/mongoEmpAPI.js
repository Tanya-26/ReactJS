const express = require("express");
const router = express.Router();
const emp = require("../../db/empModel.js");

router.get("/", async (req, res) => {
  try {
    const allEmpData = await emp.find();
    if (allEmpData.length === 0) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.status(200).json(allEmpData);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to fetch employees" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const empData = await emp.findById(req.params.id);
    if (!empData) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.status(200).json(empData);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid employee ID" });
    }
    console.log(error);
    res.status(500).json({ message: "Failed to fetch employee" });
  }
});

router.post("/", async (req, res) => {
  try {
    const newEmp = await emp.create(req.body);
    if (!newEmp) {
      return res.status(404).json({ message: "Record not inserted!" });
    }
    res.status(200).json({ message: "Data inserted Successfully", newEmp });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({ message: "Request body must be a JSON object" });
  }

  const updates = {};
  for (const field of ["name", "position", "address"]) {
    if (Object.prototype.hasOwnProperty.call(req.body, field)) {
      updates[field] = req.body[field];
    }
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ message: "Provide at least one employee field to update" });
  }

  try {
    const updatedEmp = await emp.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true },
    );
    if (!updatedEmp) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.status(200).json({ message: "Employee updated successfully", employee: updatedEmp });
  } catch (error) {
    if (error.name === "CastError" || error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    console.log(error);
    res.status(500).json({ message: "Failed to update employee" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deletedEmp = await emp.findByIdAndDelete(req.params.id);
    if (!deletedEmp) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.status(200).json({ message: "Record deleted successfully", employee: deletedEmp });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid employee ID" });
    }
    console.log(error);
    res.status(500).json({ message: "Failed to delete employee" });
  }
});

module.exports = router;
