import http from "http";

http
  .get("http://localhost:3000/api", (res) => {
    let data = "";

    res.on("data", (chunk) => {
      data += chunk;
    });

    res.on("end", () => {
      const result = JSON.parse(data);
      console.log("Name:", result.name);
      console.log("Student ID:", result.studentId);
    });
  })
  .on("error", (err) => {
    console.log("Error:", err.message);
  });
