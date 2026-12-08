const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString =
  "mongodb+srv://azizsalihjan_db_user:n50wkVwJ38mU1PIK@cluster1.2anllan.mongodb.net/";

mongodb.MongoClient.connect(
  connectionString,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
  (err, client) => {
    if (err) console.log("ERROR while connecting MongoDB", err);
    else {
      console.log("MongoDB connection success!");
      module.exports = client;

      const app = require("./app");
      const server = http.createServer(app);
      let PORT = 3000;
      server.listen(PORT, function () {
        console.log(
          `The server ran successfully on port: ${PORT}, http://localhost:${PORT}`,
        );
      });
    }
  },
);
