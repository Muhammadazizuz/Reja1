console.log("Web serverni boshlasj");
const express = require("express");
const app  = express();
const http = require("http");

//1 KIRISH
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended: true}));


//2 Sessions

//3 BSR BACKEND SIDE RENDERING/ VIEWS
app.set("views", "views");
app.set("view engine", "ejs");


//4 Routiong
// app.get("/hello", function(req, res){
//     res.end(`<h1 style = "background : red" >Hello World</h1>`);

// });
// app.get("/gift", function(req, res){
//     res.end(`<h1 style = "background : red" >Sovg'alar bo'limi</h1>`);

// });
app.post("/create-item", (req, res)=>{
    console.log(req.body);
    res.json({test:"success"});
});
app.get("/", function (req, res){
    res.render("xarid");
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function() {
    console.log(`The server ran successfully on port: ${PORT}`);
});