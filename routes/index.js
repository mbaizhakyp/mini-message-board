const express = require("express"); // required
const router = express.Router(); // required
const db = require("../db/queries");

/* GET home page. */
router.get("/", async (req, res) => {
  try {
    const messages = await db.getAllMessages();
    const formattedMessages = messages.map(message => {
      return {
        author: message.author, // Rename 'author' to 'user'
        message: message.message, // Rename 'message' to 'text'
        added: message.added,   // Keep 'added' the same
        id: message.id        // Pass the 'id' for the details link
      };
    });
    // Pass the messages array to the index view
    res.render("index", { title: "Mini Messageboard", messages: formattedMessages });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching messages");
  }
});

/* GET new message form. */
router.get("/new", function (req, res, next) {
  res.render("form");
});

/* POST new message. */
router.post("/new", async (req, res, next) => {
  // Get the data from the form's body
  try {
    const messageUser = req.body.messageUser;
    const messageText = req.body.messageText;

    // Push the new message into the array
    await db.insertMessage(messageUser, messageText);

    // Redirect back to the homepage to see the new message
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error handling posting");
  }
});

router.get("/message/:index", async (req, res, next) => {
  try {
    const id = req.params.index;
    const message = await db.getMessageById(id);
    const formattedMessage = message => {
      return {
        user: message.author, // Rename 'author' to 'user'
        text: message.message, // Rename 'message' to 'text'
        added: message.added,   // Keep 'added' the same
        id: message.id        // Pass the 'id' for the details link
      };
    };
    if (message) {
      res.render("message", { message: message });
    } else {
      // If no message is found, send a 404 Not Found error
      res.status(404).send("Message not found");
    }
  } catch (err) {
    console.error(err);
    res.status(500).send("Error Displaying Details");
  }
});

module.exports = router;
