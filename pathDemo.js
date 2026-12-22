const path = require("path");

const temp = "./abc/xyz/arjun.txt";

console.log("dirname = ", path.dirname(temp));
console.log("basename = ", path.basename(temp));
console.log("extname = ", path.extname(temp));
