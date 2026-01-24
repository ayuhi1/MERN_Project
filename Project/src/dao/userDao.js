import User from '../model/user.js';

const userDao = {
    findByEmail: async(email) =>{
        const user = await User.findOne({email});
        return user;
        // return await User.findOne({email});
    },
    create: async(userData)=>{
        const newUser = new User(userData);
        return await newUser.save();
    }
};

export default userDao;