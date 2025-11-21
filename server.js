const express = require("express")

const app = express.Router();

app.listen("3000",()=>{
    console.log("server is started ad port", 3000)
})