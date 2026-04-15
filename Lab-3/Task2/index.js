const http = require("http");
const url = require("url");

const server = http.createServer((req, res) => {
  const q = url.parse(req.url, true);
//   if (q.pathname != "/favicon.ico") {
//     console.log(q);
//   }
  switch (q.pathname) {
    case "/":
      if (q.query.name) {
        res.end(`Hello ${q.query.name}`);
      } else {
        res.end("Hello To The World");
      }
      break;
    case "/about":
      if (q.query.name) {
        res.end(`About ${q.query.name} ${q.query?.surname ?? ""}`);
      } else {
        res.end("About To The World");
      }
      break;
    default:
      res.end("404 Not Found");
      break;
  }
});

server.listen(8080, () => {
  console.log("Server running at http://localhost:8080/");
});
