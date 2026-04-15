const express = require("express");
const fs = require("fs");
const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
  fs.appendFile(
    "log.txt",
    `The User Landed on Landing Page at ${Date.now()}\n`,
    (err) => {
      if (err) {
        console.log(err);
      }
    },
  );
  res.send("Landing Page!");
});

app.get("/about", (req, res) => {
  fs.appendFile(
    "log.txt",
    `The User Landed on About Page at ${Date.now()}\n`,
    (err) => {
      if (err) {
        console.log(err);
      }
    },
  );
  res.send("About Page!");
});

app.get("/contact", (req, res) => {
  fs.appendFile(
    "log.txt",
    `The User Landed on Contact Page at ${Date.now()}\n`,
    (err) => {
      if (err) {
        console.log(err);
      }
    },
  );
  res.send("Contact Page!");
});

app.use((req, res) => {
  fs.appendFile(
    "log.txt",
    `The User Landed on ${req.url} Page at ${Date.now()}\n`,
    (err) => {
      if (err) {
        console.log(err);
      }
    },
  );
  res.send("404 Page Not Found!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
