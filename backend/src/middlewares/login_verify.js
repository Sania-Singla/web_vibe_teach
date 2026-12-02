import jwt from "jsonwebtoken";

export default function verify_login(req, res, next){
    try {
        const token = req.cookies.token;
        console.log(token);

        if(!token) {
            return res.status(401).json({message: "Unauthorized"});
        }

        const decodedToken = jwt.verify(token, process.env.TOKEN_SECRET);

        if(!decodedToken) {
            return res.status(401).json({message: "Unauthorized"});
        }

        req.user = decodedToken

        next(); // call to controller
    }catch(error){
        return res.status(401).json({message: "Unauthorized"});
    }
}