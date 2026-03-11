const express = require('express');
const app = express();
const http = require("http");
const path = require("path");

const socketio = require("socket.io");
const server = http.createServer(app);
const io = socketio(server);

let port = 3000;

app.set("view engine" , "ejs");
app.use(express.static(path.join(__dirname, "public")));

io.on("connection" , function(socket){
    socket.on("send-location" , function(data){
        io.emit("receive-location" , {id: socket.id , ...data});
    })
    socket.on("disconnect" , function(){
        io.emit("user-disconnect", socket.id);
    });
});

app.get("/" , (req , res)=> {
    res.render("index");
});

server.listen(port, (err) => {
    if(err){
        console.log('Some error encountered');
    }
    else {
        console.log(`Servver started on port : ${port}`);
    }
});