import express from "express";
const app = express();

const port =4000;
import connectDB from "./db/connectdb.js";
import route from "./routes/route.js";

const DATABASE_URL = process.env.DATABASE_URL||"mongodb://localhost:27017";



//  database connection

connectDB(DATABASE_URL)


// Api
app.use(express.json()) 


//  route

// app.get('/', (req,res)=>{
//     res.send("Get all record") taken from here go to route and past this code 
// })
//  now import route

app.use('/',route)



app.listen(port, ()=>{
    console.log(`$ server is runing at port : ${port}`)
})