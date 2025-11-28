const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Question = require("../models/question");
const questionsData = require("./questionsData");

dotenv.config(); // assumes backend/.env

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(" MongoDB connected for seeding!");
  } catch (error) {
    console.error(" Connection failed:", error.message);
    process.exit(1);
  }
};

// Fisher–Yates shuffle algorithm
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

const seedQuestions = async () => {
  try {
    if (!questionsData || !questionsData.length) {
      console.error(" No questions found in questionsData.js");
      process.exit(1);
    }

    await Question.deleteMany();
    console.log(" Old questions removed");

    const shuffledQuestions = shuffleArray([...questionsData]);

    await Question.insertMany(shuffledQuestions);
    console.log(` ${shuffledQuestions.length} questions seeded successfully (shuffled)!`);
    process.exit();
  } catch (error) {
    console.error(" Seeding failed:", error.message);
    process.exit(1);
  }
};

connectDB().then(seedQuestions);
