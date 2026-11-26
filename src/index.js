import express from "express";
import authRoutes from "./auth.routes.js";
import { errorMiddleware } from "./middlware/globleErrorHandler.js"
const app = express();
app.use(express.json());


const port = 3000;


app.use("/api/auth", authRoutes)

app.use(errorMiddleware)



app.listen(port, () => {
    console.log("the server is running in port number", port)

})


