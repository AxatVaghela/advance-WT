const fs = require("fs");
const filename = "example.log";
function debug(str) {
  console.log(`Debug: ${str}`);
  fs.appendFile(
    filename,
    `Debug -  ${str} - ${new Date().toDateString()} - ${Date.now()}\n`,
    (err) => {
      if (err) throw err;
    },
  );
}
function info(str) {
  console.log(`Info: ${str}`);
  fs.appendFile(
    filename,
    `Info -  ${str} - ${new Date().toDateString()} - ${Date.now()}\n`,
    (err) => {
      if (err) throw err;
    },
  );
}
function warning(str) {
  console.log(`Warning: ${str}`);
  fs.appendFile(
    filename,
    `Warning -  ${str} - ${new Date().toDateString()} - ${Date.now()}\n`,
    (err) => {
      if (err) throw err;
    },
  );
}
function error(str) {
  console.log(`Error: ${str}`);
  fs.appendFile(
    filename,
    `Error -  ${str} - ${new Date().toDateString()} - ${Date.now()}\n`,
    (err) => {
      if (err) throw err;
    },
  );
}
function critical(str) {
  console.log(`Critical: ${str}`);
  fs.appendFile(
    filename,
    `Critical -  ${str} - ${new Date().toDateString()} - ${Date.now()}\n`,
    (err) => {
      if (err) throw err;
    },
  );
}

module.exports = {
  debug,
  info,
  warning,
  error,
  critical,
};
