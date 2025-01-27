// require('custom-env').env(process.env.NODE_ENV, './config');
// const net = require('net');
// const destIp = process.env.DEST_IP
// const destPort = process.env.DEST_PORT

const net = require('net');
let destIp = "recomsrv"
const destPort = 8080
let hasConnected = false; // Track if connection log is already printed

// check if we are running on docker on localy and choose the right IP/ServerName
const fs = require('fs');
const path = require('path');
// Relative path to the file
const filePath = path.join(__dirname, './config', '.env.local');
// Check if the file exists
fs.access(filePath, fs.constants.F_OK, (err) => {
    if (!err) {
      destIp = "127.0.0.1"
    }
});


function sendMessage(message){
    
    return new Promise((resolve, reject) => {
        

        const client = new net.Socket();

        client.on('data', (data) => {
            resolve(`${data.toString().trim()}`);
            client.end();
        });
        
        client.on('error', (err) => {
            reject(`Connection error: ${err.message}`);
            client.end();
        });

        client.connect(destPort, destIp, () => {
            if (!hasConnected) {
                console.log(`Connected to server at ${destIp}:${destPort}`);
                hasConnected = true;
            }
            client.write(message);
        });


    })
    
}
module.exports={
    sendMessage,

}
