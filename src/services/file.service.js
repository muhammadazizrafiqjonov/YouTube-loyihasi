class FileService {

    async createFile(req,next){
        const { title, user_id }  = req.body
        const { file } = req.files


        console.log(title, user_id)
        console.log(file)
    }
}

export default new FileService()