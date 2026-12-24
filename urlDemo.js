const url = require("url");

let temp =
  "https://www.google.com:123/search?q=zoom+in+mac+shortcut&rlz=1C5XQIR_enIN1181IN1181&name=arjun&age=32";

const ans = url.parse(temp, true);

console.log(ans.query.name);
