const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("This is a first page from express");
});
app.post("/about", (req, res) => {
  res.send("This is post of about");
});

app.listen(3000, () => {
  console.log("Express Server started @ 3000");
});
