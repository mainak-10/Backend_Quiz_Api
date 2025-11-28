const express = require("express");
const morgan = require('morgan');
const cors = require("cors");

// Load environment variables from .env
require('dotenv').config();

const questionRoutes = require("./routes/questionRoutes"); 

const connectDB = require("./dbase/dbconnect");  

const app = express();

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

/** app middlewares */
app.use(morgan('tiny'));
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/api/questions", questionRoutes);

app.use("/", (req, res) => {
  res.send("<h1>Welcome To Quiz App</h1>");
});


app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
