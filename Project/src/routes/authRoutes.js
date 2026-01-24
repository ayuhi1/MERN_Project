import express from 'express';
import control from '../controllers/authController.js'
import users from '../dao/userDb.js'

const route = express.Router();

route.post("/register", control.register);
route.post("/login",control.login);

route.get("/users",(req,res)=>{
    return res.status(400).json(users);
});
export default route;





