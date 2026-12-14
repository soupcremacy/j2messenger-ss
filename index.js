const express = require("express")
const path    = require("path")
const app     = express()
const port    = 80

app.get("/getmessages", (req, res) => {
    res.sendFile(path.join(__dirname, "conv.json"))
})
app.get("/login", (req, res) => {
    res.send("200")
    console.log("sent 200")
})
app.get("/getcontacts", (req, res) => {
    res.sendFile(path.join(__dirname, "contacts.json"))
})

app.listen(port, (err) => {
    console.error(err)
})