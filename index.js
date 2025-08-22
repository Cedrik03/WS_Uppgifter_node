import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World från TypeScript!");
});

app.listen(port, () => {
  console.log(`Servern körs på http://localhost:${port}`);
});
