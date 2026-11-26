import jwt from "jsonwebtoken"



export const verifyToken = (req, res, next) => {
    try {

        const authHeader = req.headers.authorization;
        if (!authHeader) throw new Error("no token is passed")

        const token = authHeader.split(" ")[1];

        let decode = jwt.verify(token, "mySecretKey")

        req.user = decode
        next()
    } catch (error) {

        return res.status(401).json(error.message)
    }


}

