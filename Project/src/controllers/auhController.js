import users from "../dao/userDb.js"

const authController= {
    login : (req,res) =>{
        const {email,password} = req.body;

    if(!email || !password){
        return res.status(400).json({
            message:"ALL fields required"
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
},

    register : (req,res)=>{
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
    }
}
export default authController;