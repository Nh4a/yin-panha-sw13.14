const express = require("express");

const router = express.Router();
const {
  getAllStudent,
  createStudent,
  getStudentById
} = require("../controllers/studentController");

// 1. Using method get + status : 200
router.get("/", getAllStudent);

// 2. Using method post + status : 201
router.post("/", createStudent);

//3, 
router.get("/:id", getStudentById);


module.exports = router;
