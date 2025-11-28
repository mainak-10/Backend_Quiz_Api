const express = require("express");
const router = express.Router();
const {
  getAllQuestions,
  getRandomQuestions,
  addQuestion,
  updateQuestion,
  deleteQuestion,
} = require("../controller/questionController");


router.get("/", getAllQuestions);


router.get("/random", getRandomQuestions);


router.post("/", addQuestion);


router.put("/:id", updateQuestion);


router.delete("/:id", deleteQuestion);

module.exports = router;
