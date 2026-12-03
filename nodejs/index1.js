const express = require("express");
const path = require("path");
const mongoosh = require("mongoose");
const app = express();
const port = Number(process.env.PORT) || 3001;

// app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// app.use(express.static(path.join(__dirname, "/public1")));

const router = require("./routes/mongodb/mongoEmpAPI.js");
app.use("/emp", router);

app.listen(port, (error) => {
  if (error) {
    console.log(error.message);
    return;
  }
  mongoosh
    .connect("mongodb://localhost:27017/empdb")
    .then(() => console.log("Connected to MongoDB.."))
    .catch((error) => console.log(error));
  console.log(`Running server on: http://127.0.0.1:${port}`);
});
