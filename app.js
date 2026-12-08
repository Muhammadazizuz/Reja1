console.log("Web serverni boshlash");
const express = require("express");
const app = express();

// Mongo connect
const db = require("./server.js").db("reja");

// 1 KIRISH
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2 Sessions

// 3 BSR BACKEND SIDE RENDERING / VIEWS
app.set("views", "views");
app.set("view engine", "ejs");

// 4 Routing
app.post("/create-item", (req, res) => {
  console.log(req.body);
  res.json({ test: "success" });
});

app.get("/", function (req, res) {
  res.render("reja");
});

module.exports = app;