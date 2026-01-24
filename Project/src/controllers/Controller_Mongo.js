
import userDao from '../dao/userDao.js'
import bcrypt from 'bcryptjs';
const authController= {
    login : async (req,res) =>{
        const {email,password} = req.body;

    if(!email || !password){
        return res.status(400).json({
            message:"ALL fields required"
        })
    }

    const user = await userDao.findByEmail(email);

    const isMatch = await bcrypt.compare(password , user.password);
    if(user && isMatch){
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

    register : async (req,res)=>{
        const {email,name,password} = req.body;
        if(!name || !email || !password){
            return res.status(400).json({
                "message" : "All Field required" 
            });
        }
    
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);

        await userDao.create({
        
            name:name,
            email:email,
            password:hashedPassword
        })
        .then (u=>{
        return res.status(201).json({
            message: 'user registered',
            user: {
                id: u._id
            }
        })
    })
    .catch(error=>{
        if(error.code === 'User_Exist'){
            console.log(error);
            return res.status(400).json({
                message:"User with the email already exist"
            });
        }
        else{
            return res.status(500).json({
                message:"Internal Server error"
            });
        }
    })
    }
}
export default authController;