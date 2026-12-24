const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url == "/about") {
    res.end("about us page");
  } else if (req.url == "/contact") {
    res.end("contact us page");
  } else {
    res.end("Hiiiiiiii new 5");
  }
});

server.listen(3000, () => {
  console.log("Server started @ 3000");
});
