import http from "http";
import fs from "fs";
import { json } from "stream/consumers";
const server = http.createServer((req, res) => {
  if (req.url === "/") {
    fs.readFile("index.html", (err, data) => {
      if (err) {
        res.writeHead(500, { "content-type": "text/plain" });
        res.end("Error loading file");
      } else {
        res.writeHead(200, { "content-type": "text/html" });
        res.end(data);
      }
    });
  } else if (req.url === "/api") {
    const studentData = {
      name: "khaled",
      studentId: "12326115",
    };
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(studentData));
  } else {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("404 Not Found");
  }
});
server.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
