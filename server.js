const express = require('express')
const app = express()
const http = require('http').createServer(app)
const io = require('socket.io')(http)

app.use(express.static('public'))

app.get('/', (req, res) => {
    res.sendFile(__dirname+"/public/board.html")
})

app.get('/admin', (req, res) => {
    res.sendFile(__dirname+"/public/admin.html")
})


http.listen(3000, () => {
    console.log("Connected to port 3000")
})












































