const child_process = require("child_process");

child_process.exec("python demo.py", (err, stdout, stderr) => {
  console.log(stdout);
});
