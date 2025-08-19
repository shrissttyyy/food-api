const express=require("express")
const app=express()
const dotenv=require("dotenv").config()
const connectDb=require("./config/connectionDb")
const { connect } = require("mongoose")
const cors=require("cors")
import cors from 'cors';
app.use(cors({
  origin: ['http://localhost:5173', 'https://<shrissttyyy>.github.io'],
  credentials: true
}));


const port = process.env.PORT || 5000;
app.listen(port, '0.0.0.0', () => console.log(`API on ${port}`));

const PORT= process.env.PORT || 5000
connectDb()

app.use(express.json())
app.use(cors())
app.use(express.static("public"))

app.use("/",require("./routes/user"))
app.use("/recipe",require("./routes/recipe"))

app.listen(PORT,(err) => {
    console.log(`app is listening on port ${PORT}`)
})