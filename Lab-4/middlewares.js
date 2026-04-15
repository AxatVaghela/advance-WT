const fs = require('fs');

function logRequest(req , res, next){
    fs.appendFile('log.txt', `User with IP : ${req.ip} , visited The URL : ${req.url}\n`, (err) => {
        if (err) {
            console.error('Error writing to log file', err);
        }    });
    next();
}


module.exports = { logRequest };