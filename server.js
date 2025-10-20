require("dotenv").config();
const express = require("express");

// Import Routers
import { router as personRouter } from "./routers/person-router";

// Create an express APP
const app = express();
app.use(express.json())

// Bring in some routers
app.use("/person", personRouter);


app.get("/", (req,res) => {
  res.send("Server is running")
})

app.listen(3000, () => {
  console.log("listening on port 3000")
});