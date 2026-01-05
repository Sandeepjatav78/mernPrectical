
const fs = require("fs");

fs.writeFileSync("input.txt", "Hello, this is Node.js file system");

const data = fs.readFileSync("input.txt", "utf8");

fs.writeFileSync("output.txt", data);

console.log("File read and write operation completed");
