// Import Question model
const Question = require("../models/question");

// @desc Get all questions (shuffled)
// GET /api/questions
const getAllQuestions = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.topic) {
      filter.topic = req.query.topic;
    }

    // Count total documents
    const total = await Question.countDocuments(filter);

    // Use aggregation pipeline to shuffle and paginate
    const questions = await Question.aggregate([
      { $match: filter },
      { $sample: { size: total } }, // shuffle all
      { $skip: skip },
      { $limit: limit }
    ]);

    res.status(200).json({
      total,
      page,
      pages: Math.ceil(total / limit),
      questions
    });
  } catch (error) {
    console.error("Error fetching questions:", error);
    res.status(500).json({ message: "Server Error" });
  }
};


// @desc Get random questions (e.g., for a quiz session)
// GET /api/questions/random?count=10
const getRandomQuestions = async (req, res) => {
  try {
    const count = parseInt(req.query.count) || 10; // default 10
    const questions = await Question.aggregate([{ $sample: { size: count } }]);
    res.status(200).json(questions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc Add a new question
// POST /api/questions
const addQuestion = async (req, res) => {
  try {
    const { questionText, correctAnswer, incorrectAnswers, topic } = req.body;

    // validate inputs
    if (
      !questionText ||
      !correctAnswer ||
      !incorrectAnswers ||
      incorrectAnswers.length !== 3 ||
      !topic
    ) {
      return res.status(400).json({
        message: "Please provide questionText, correctAnswer, topic, and exactly 3 incorrect answers",
      });
    }

    const question = new Question({
      questionText,
      correctAnswer,
      incorrectAnswers,
      topic,
    });

    await question.save();

    res.status(201).json({
      message: "Question added successfully!",
      question,
    });
  } catch (error) {
    console.error("Error adding question:", error);
    res.status(500).json({ message: "Server Error" });
  }
};// this will add question on DB at the last or end

//to update
const updateQuestion = async (req, res) => {
  try {
    const allowedUpdates = ["questionText", "correctAnswer", "incorrectAnswers", "topic"];
    const updates = {};
    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const question = await Question.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }

    res.status(200).json({ message: "Question updated", question });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};


// @desc Delete a question by ID
// DELETE /api/questions/:id
const deleteQuestion = async (req, res) => {
  try {
    const question = await Question.findByIdAndDelete(req.params.id);

    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }

    res.status(200).json({ message: "Question deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Export all functions
module.exports = {
  getAllQuestions,
  getRandomQuestions,
  addQuestion,
  updateQuestion,
  deleteQuestion,
};
