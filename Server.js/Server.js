import express from "express";

const app = express();

app.use(express.json())
app.post("/register",(req,res)=>{
    const {email,name,password} = req.body;
    if(!name || !email || !password){
        return res.status(400).json({
            "message" : "All Field required" 
        });
    }

    /**Implement logic to check if user with the same email
     * already exist in the user object
     */

});

app.listen(5000);
