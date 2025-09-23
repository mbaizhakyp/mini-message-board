const express = require('express'); // required
const router = express.Router(); // required

// messages array
const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

/* GET home page. */
router.get('/', function(req, res, next) {
  // Pass the messages array to the index view
  res.render('index', { title: 'Mini Messageboard', messages: messages });
});

/* GET new message form. */
router.get('/new', function(req, res, next) {
  res.render('form');
});

/* POST new message. */
router.post('/new', function(req, res, next) {
  // Get the data from the form's body
  const messageUser = req.body.messageUser;
  const messageText = req.body.messageText;

  // Push the new message into the array
  messages.push({ text: messageText, user: messageUser, added: new Date() });

  // Redirect back to the homepage to see the new message
  res.redirect('/');
});

router.get('/message/:index', function(req, res, next) {
    const index = req.params.index;
    const message = messages[index];
    if (message) {
        res.render('message', { message: message });
    }
});

module.exports = router;