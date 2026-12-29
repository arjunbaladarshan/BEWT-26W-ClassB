const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html");
  if (req.url == "/") {
    res.write("This is a home page");
  } else if (req.url == "/about" && req.method == "GET") {
    res.write("This is a about page with get method");
  } else if (req.url == "/about" && req.method == "POST") {
    res.write("This is a about page with post method");
  } else if (req.url == "/contact") {
    res.write("This is a contact page");
  } else {
    res.statusCode = 404;
    res.write("No Page found");
  }

  res.end("");
});

server.listen(3000, () => {
  console.log("Server started @ 3000");
});
