const express = require("express"); // required
const app = express(); // required
const Router = express.Router();
const path = require('node:path'); // required

// Sample messages array
const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

app.set("view engine", "ejs"); // required
app.set("views", path.join(__dirname, "views")); // required
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("index", { title: "Mini Messageboard", messages: messages });
});

app.get("/new", (req, res) => {
  res.render("new");
});

app.listen(3000, (err) => {
  if (err) {
    return console.log("Something bad happened", err);
  }

  console.log("Server is listening on 3000");
});
