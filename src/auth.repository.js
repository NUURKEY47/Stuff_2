import prisma from "./config.js";



export const authRegistryRepository = {

    findUserEmailBy: async (email) => {
        return await prisma.user.findUnique(
            { where: { email: email } });
    },
    createUserData: async (userdata) => {
        return await prisma.user.create({
            data: userdata
        })
    }

}




