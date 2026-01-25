import { Router } from "express";
import FilesController from "../controllers/files.controller.js"
import validation from "../middleware/validation.js";

const router =  Router()

router 
      .post("/api/files", validation.files, FilesController.createFile)  

    //   .get("/api/files", UserController.getAllFiles)


export default router