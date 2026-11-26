import { authRegistryRepository } from "./auth.repository.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";
import { AppError } from "./errorhandler/errorHandler.js";

export const authRegistryService = {

    register: async (data) => {
        const { name, email, password, role = "Tenant" } = data;

        const findUser = await authRegistryRepository.findUserEmailBy(email)
        if (findUser) throw new AppError("Email already exists", 400);

        const hashPassword = await bcrypt.hash(password, 10)

        const userdata = await authRegistryRepository.createUserData({ name, email, hashPassword, role })
        return userdata;

    },

    login: async (data) => {

        const { email, password, role } = data;

        const userEmail = await authRegistryRepository.findUserEmailBy(email)

        if (!userEmail) throw new AppError("Invalid email or password", 401);

        const comparePassword = await bcrypt.compare(password, userEmail.hashPassword)

        if (!comparePassword) throw new AppError("Invalid email or password", 401);

        //sign token  with user payload(details)

        const token = jwt.sign({
            id: userEmail.id,
            name: userEmail.name,
            email: userEmail.email,
            role: userEmail.role
        },

            "mySecretKey",
            {
                expiresIn: "1h"
            }


        )


        return { email, token }


    }

}


