const list_student = require("../models/studentModel");
const ListStudent = require("../models/studentModel");

const getAllStudent = (req, res) => {
  res.status(200).json({
    status: 200,
    message: "Get students success",
    data: ListStudent,
  });
};

const createStudent = (req, res) => {
  const { student_name, gender, payment, subject, age } = req.body;

  const newStudent = {
    student_id: ListStudent.length + 1,
    student_name: student_name.trim(),
    payment,
    age,
    subject,
  };

  list_student.push(newStudent);

  return res.status(201).json({
    status: 201,
    message: "Create student successfully",
    data: newStudent,
  });
};
// 3, create getStudentById() -> (Status: 400, 404, 200)
const getStudentById = (req, res) => {
  const id = Number(req.params.id);
  // A. Set status 400 bad request
  if (!Number.isInteger(id) || id < 0) {
    return res.status(400).json({
      status: 400,
      message: "StudentId must be integer not string",
    });
  }

  // B. Set status 404 Not found
  const findstudent = list_student.find((student) => (student.student_id == id));

  if (!findstudent) {
    return res.status(404).json({
      status: 400,
      message: "StudentId not found!, Check again",
    });
  }

  // C. Set status 200 get id success
  return res.status(200).json({
    status: 200,
    message: "Student get by id successfully",
    data: findstudent,
  });
};

module.exports = { getAllStudent, createStudent, getStudentById };

//
