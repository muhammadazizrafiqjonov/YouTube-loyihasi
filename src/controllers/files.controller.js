import fileService from "../services/file.service.js"

class FileController{


    async createFile(req, res, next){
        try {
            const data =  await fileService.createFile(req,next)
        } catch (error) {
            next(error)
        }
    }
}

export default new FileController