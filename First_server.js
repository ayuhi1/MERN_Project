import express from "express";

const app = express();

const users = [];

app.use(express.json())
app.post("/register",(req,res)=>{
    console.log("REGISTER DATA", req.body);
    const {email,name,password} = req.body;
    if(!name || !email || !password){
        return res.status(400).json({
            "message" : "All Field required" 
        });
    }

    /**Implement logic to check if user with the same email
     * already exist in the user object
     */
    const user = users.find(u => u.email ===email);
    if(user){
        return res.status(400).json({
            message: `User already exist with email: ${email}`
        });
    }
    const newUser = {
        id: users.length +1,
        name: name,
        email: email,
        password: password,
    }

    users.push(newUser);

    return res.status(201).json({
        message: 'user registered',
        user: {
            id: newUser.id
        }
    })
});

/* 
* Create a POST API with path /login which takes in email and password from body
and checks if user with same email and password exist in the users array.
if yes return 200 response otherwise 400 response.
*/

app.post("/login",(req,res)=>{
    console.log("Login Trying :", req.body);
    const {email,password} = req.body;

    if(!email || !password){
        return res.status(400).json({
            message:"ALL field require"
        })
    }

    const user = users.find(u=>u.email===email && u.password === password);

    if(user){
        return res.status(200).json({
            message:"User authenticated",
            user:user
        })
    }
    else{
        return res.status(400).json({
            message: "Invalid user or password"
        })
    }

})

app.listen(5000, ()=>{
    console.log("Server is running on port 5000");
});
