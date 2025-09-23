const express = require("express"); // required
const path = require("path"); // required
const app = express(); // required
const indexRouter = require("./routes/index"); // indexRouter

// Ejs setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Parse form data
app.use(express.urlencoded({ extended: true }));

// Router for all incoming requests
app.use("/", indexRouter);

// Start the server
const PORT = 3000;
app.listen(PORT, (err) => {
  if (err) {
    console.log(err);
  }
  console.log(`Server started on port ${PORT}`);
});
