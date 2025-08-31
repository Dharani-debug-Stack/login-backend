const express = require("express")
const cors = require("cors")


const app = express()
app.use(cors())
app.use(express.json())

let name = ""
let pwd = ""

app.post("/signup", function (req, res) {
  name = req.body.username
  pwd = req.body.password
  console.log(name, pwd)
})

app.post("/", function (req, res) {
  if (req.body.username == name && req.body.password == pwd) {
    res.send(true)
    console.log("sucess")
  }
  else {
    res.send(false)
    console.log("fail")
  }
})

app.listen(3000, function () {
  console.log("server started...")
})
