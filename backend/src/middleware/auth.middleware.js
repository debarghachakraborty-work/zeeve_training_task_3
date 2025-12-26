import jwt from "jsonwebtoken";
import pool from "../../config/db.js"

export const protectedRoute = async (req, res , next)=>{
    try{
        const token = req.cookies.jwt;
         if(!token){
            return res.status(401).json({message : "unauthorized"})
        }
         const decode = jwt.verify(token , process.env.JWT_SECRET);
         if(!decode){
            return res.status(401).json({message : "invalid token"})
        }

        const user = await pool.query(
            'SELECT id, name, email FROM users WHERE id = $1',
            [decode.userId]
        );

        if (!user.rows[0]) {
            return res.status(404).json({ message: "User not found" });
        }

        req.user = user.rows[0];
        next();
    }catch(error){
        console.log("Error in protectRoute middleware: ", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
}