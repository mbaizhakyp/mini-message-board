#! /usr/bin/env node

const { Client } = require("pg");
require("dotenv").config();

const SQL = `
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  author VARCHAR ( 255 ) NOT NULL,
  message VARCHAR ( 255  ) NOT NULL,
  added TIMESTAMP NOT NULL
);

INSERT INTO messages (author, message, added) 
VALUES
    ('Amando', 'Hi there!', CURRENT_TIMESTAMP),
    ('Charles', 'Hello World!', CURRENT_TIMESTAMP);
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
