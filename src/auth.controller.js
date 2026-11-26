
import { authRegistryService } from "./auth.service.js";
import jwt from "jsonwebtoken";
import z from "zod"
import { AppError } from "./errorhandler/errorHandler.js";


export const authRegistry = async (req, res, next) => {
    try {
        const data = await authRegistryService.register(req.body)
        console.log(data);



        return res.status(201).json(data);
    } catch (error) {
        next(error);
    }


}

export const authLogin = async (req, res, next) => {

    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json(" email or password empty")

        const result = await authRegistryService.login(req.body)
        console.log(result);

        return res.status(201).json(result)

    } catch (error) {
        next(error);

    }

}

export const getMe = (req, res) => {

    return res.status(201).json(req.user)
}
