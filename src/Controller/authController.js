
import userDao from '../Dao/userDao.js'
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
const authController= {
    login : async (req,res) =>{
        const {email,password} = req.body;

    if(!email || !password){
        return res.status(400).json({
            message:"ALL fields required"
        })
    }

    const user = await userDao.findByEmail(email);

    if(!user){
        return res.status(400).json({
            message: "Invalid user or password"
        });
    }

    const isMatch = await bcrypt.compare(password , user.password);
    if(user && isMatch){

        const token = jwt.sign({
            name:user.name,
            email:user.email,
            id:user._id
            },
         process.env.JWT_SECRET,
            {expiresIn: '1h'});

        res.cookie('jwtToken', token, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            path: '/'
        });
        console.log("COOKIES RECEIVED:", req.cookies);
        return res.status(200).json({
            message:"User authenticated",
            user:{
                name: user.name,
                email:user.email,
                id:user._id,
            }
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
    
        const hashedPassword = await bcrypt.hash(password,10);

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