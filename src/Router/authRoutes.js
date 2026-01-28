import express from 'express';
import control from '../Controller/authController.js'

const route = express.Router();

route.post("/register", control.register);
route.post("/login",control.login);

export default route;





