import  dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import Routes from './Project/src/routes/Route_mongo.js';
import mongoose from 'mongoose';

const app=express();

app.use(express.json());  //MiddleWare 
mongoose.connect(process.env.MongoDb_Connection_url)
.then(()=>{
    console.log('MongoDb connected')
    console.log("DB NAME:", mongoose.connection.name);
})
.catch((error)=>{
    console.log(`Error in the database: ${error}`)
})



app.use('/auth',Routes);

app.listen(5000, (err)=>{
    if(err) console.log(err);
    else
    console.log("Server is running on port 5000");
});