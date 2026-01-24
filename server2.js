import express from 'express';
import Routes from './Project/src/routes/authRoutes.js';

const app=express();

app.use(express.json());  //MiddleWare 

app.use('/auth',Routes);

app.listen(5000, (err)=>{
    if(err) console.log(err);
    else
    console.log("Server is running on port 5000");
});