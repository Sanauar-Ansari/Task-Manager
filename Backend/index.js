import express from "express";
import dotenv from "dotenv";
dotenv.config();
import "./config/Mongoose.js"
import cookieParser from "cookie-parser";
import cors from "cors";
import { signup ,signin} from "./controllers/authController.js";
import { checkAuhentication } from "./middleware/authMiddleware.js";
import {getTasks,createTask,updateTask,deleteTask} from "./controllers/taskController.js"


const app=express();

// CORS
const allowedOrigins = [
  'http://localhost:5173',
  'https://fanciful-shortbread-f029ce.netlify.app'
];

app.use(cors({
  origin: function (origin, callback) {
    // allow requests with no origin (like mobile apps or Postman)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true // allow cookies
}));
// when Frontend send data in json then we have to parse it 
app.use(express.json());
// parse the cookie
app.use(cookieParser());



app.post("/api/register",signup);
app.post("/api/login",signin);
app.get("/api/fetch-task",checkAuhentication,getTasks);
app.post("/api/create-task",checkAuhentication,createTask);
app.put("/api/update-task/:id",checkAuhentication,updateTask);
app.delete("/api/delete-task/:id",checkAuhentication,deleteTask);



app.get("/",checkAuhentication,(req,res)=>{
    res.send("hiii")
});


// server log
const port=process.env.PORT || 5000;

app.listen(port,(error)=>{
    if(error){
        console.error("Error while starting server:", error);
    }else{
        console.log("Server successfully running on port no.:",port)
    }
})