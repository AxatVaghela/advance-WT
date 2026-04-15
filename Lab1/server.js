const http = require('http');
let name = "Rishi";
let obj = {
    "name" : "Rishi",
    "surname" : "Mehta"
}

let server = http.createServer((req,res) =>{
    res.write(JSON.stringify(obj))
    res.end();
})


server.listen(3001 , ()=>{
    console.log("Server is Running on Port 3001.")
})

