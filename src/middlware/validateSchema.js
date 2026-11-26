
import { z } from "zod"

export const validateSchema = (schema) => {
    return (req, res, next) => {
        try {
            req.body = schema.parse(req.body)
            next();

        } catch (error) {
            console.log(error.message);
            return res.status(401).json(error.message)


        }



    }
}

