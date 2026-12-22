const fs = require("fs");

// fs.exists("./first1.js", (ans) => {
//   console.log("Callback called and ans = ", ans);
// });

// const ans = fs.existsSync("./first.js");
// console.log("Sync ans = ", ans);

// fs.stat("./first1.js", (err, ans) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log(ans);
//   }
// });

// fs.readFile("./test.txt", (err, data) => {
//   console.log(data.toLocaleString());
// });

// const ans = fs.readFileSync("./test.txt");
// console.log(ans.toLocaleString());
// console.log("Thank you");

// fs.rename("./arjun.txt", "test.txt", (err) => {
//   if (err) {
//     console.log("Some Error occured");
//   }
// });

fs.unlink("./test.txt", (err) => {
  if (err) {
    console.log("Some error occured ", err);
  }
});
