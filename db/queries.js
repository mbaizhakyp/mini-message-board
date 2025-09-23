const pool = require("./pool");

async function getAllMessages() {
  const { rows } = await pool.query("SELECT * FROM messages");
  return rows;
}
async function insertMessage(author, message) {
  await pool.query("INSERT INTO messages (author, message, added) VALUES ($1, $2, CURRENT_TIMESTAMP)", [author, message]);
}
async function getMessageById(id) {
  const { rows } = await pool.query("SELECT * FROM messages WHERE id = $1", [id]);
  return rows[0]; // Return the first (and only) result
}

module.exports = {
  getAllMessages,
  insertMessage,
  getMessageById,
};