import { authRegistry, authLogin, getMe } from "./auth.controller.js"
import { verifyToken } from "./middlware/verifyToken.js";
import { authorizeRoles } from "./middlware/authorizeRoles.js"
import { validateSchema } from "./middlware/validateSchema.js";
import { authSchema } from "./validation/auth.schema.js";


import express from "express"


const router = express.Router();


router.post('/register', validateSchema(authSchema), authRegistry)
router.post('/login', authLogin)
router.get('/me', verifyToken, getMe)
router.get("/landlord-only", verifyToken, authorizeRoles("LANDLORD"))

export default router;
