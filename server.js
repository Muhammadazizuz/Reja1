require("dotenv").config();
const http = require("http");
const { MongoClient } = require("mongodb");

const connectionString = process.env.MONGODB_URI;
const client = new MongoClient(connectionString);

async function start() {
  try {
    await client.connect();
    console.log("MongoDB connection success!");
    module.exports = client;

    const app = require("./app");
    const server = http.createServer(app);
    const PORT = 3000;
    server.listen(PORT, function () {
      console.log(`The server ran successfully on port: ${PORT}, http://localhost:${PORT}`);
    });
  } catch (err) {
    console.log("ERROR while connecting MongoDB", err);
  }
}

start();