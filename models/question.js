const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  questionText: { type: String, required: true },
  
  // store the correct answer separately
  correctAnswer: { type: String, required: true },

  // store 3 wrong answers
  incorrectAnswers: {
    type: [String],
    validate: [arr => arr.length === 3, "Must have exactly 3 incorrect answers"],
    required: true,
  },

  topic: { type: String, required: true }, // topic category
});

module.exports = mongoose.model("Question", questionSchema);
