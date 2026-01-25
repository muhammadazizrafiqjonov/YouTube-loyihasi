import { Router } from "express";
import UserController from "../controllers/users.controller.js"
import validation from "../middleware/validation.js";

const router =  Router()

router 
      .post("/api/register", validation.register, UserController.register)  
      .post("/api/login", validation.login, UserController.login)

      .get("/api/users", UserController.getAllUsers)


export default router