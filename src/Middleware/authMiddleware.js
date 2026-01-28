import jwt from 'jsonwebtoken';

const AuthMiddleware = {
    protect: async (req,res,next)=>{
        try{
            const token = req.cookies?.jwtToken;

            if(!token){
                return res.status(400).json({
                    error: 'Unauthorised access'
                })
            }
            try{
                const user= jwt.verify(token, process.env.JWT_SECRET);
                req.user = user;
                next();
            }
            catch(err){
                return  res.status(400).json({
                    error: 'Unauthorised access'
                });
            }
        }
        catch(error){
            console.log(error);
        }
    }
}
export default AuthMiddleware;