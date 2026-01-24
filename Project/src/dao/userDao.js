import User from '../model/user.js';

const userDao = {
    findByEmail: async(email) =>{
        const user = await User.findOne({email});
        return user;
        // return await User.findOne({email});
    },
    create: async(userData)=>{
        const newUser = new User(userData);
        try{
            return await newUser.save();
        }
        catch(err){{
            if(err.code==11000){
                const error= new Error();
                error.code = 'User_Exist';
                throw error;
            }
            else{
                console.log(err);
                throw new Error('Something went wrong while communicate with db');
            }
        }
        }
    }
};

export default userDao;