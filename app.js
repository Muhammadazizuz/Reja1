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

// 4 Routing code
app.post("/create-item", async (req, res) => {
  console.log("user entered /create-item");
  const new_reja = req.body.reja;
  try {
    await db.collection("plans").insertOne({ reja: new_reja });
    res.end("successfully added");
  } catch (err) {
    console.log(err);
    res.end("something went wrong");
  }
});

app.get("/", async function (req, res) {
  console.log("user entered /");
  try {
    const data = await db.collection("plans").find().toArray();
    res.render("reja", { items: data });
  } catch (err) {
    console.log(err);
    res.end("something went wrong");
  }
});

module.exports = app;