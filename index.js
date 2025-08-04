const express = require("express");
const { default: fetch } = require("node-fetch");

const app = express();

const DATA_SERVER_HOST =
  process.env.DATA_SERVER_HOST || "http://localhost:3005";

app.get("/", (req, res) => {
  fetch(DATA_SERVER_HOST)
    .then((res) => res.json())
    .then((date) => {
      res.send(`Current time is ${date}\n`);
    });
});

app.listen(3000, () => {
  console.log("index.js is Ready");
});
