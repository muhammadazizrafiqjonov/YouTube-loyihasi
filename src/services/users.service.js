import pool from "../database/config.js"
import { extname } from "path"
import { ComparePassword, HashPassword } from "../utils/bcrypt.js"
import JWT from "jsonwebtoken"
import { ConflictError, InternalServerError, NotFoundError } from "../utils/error.js"
import { join } from "path"
class UserService {
    constructor(){}

    async register(body, files, next){
        const { username, password } = body
        const { file } = files

        const fileName = new Date().getTime() + extname(file.name)

        const existUser  = await pool.query("select * from users where username = $1", [username])

        if(existUser.rowCount){
            throw new ConflictError(409, "User already exist")
        }

        const newUser = await pool.query("insert into users(username, password,avatar) values($1, $2, $3) RETURNING *",
            [username, await HashPassword(password), fileName]
        )

  
        file.mv(join(process.cwd(), "src", "uploads", fileName), (err) => {
            if(err){
                throw new InternalServerError(500, err)
            }
        })
        return {
            status:201,
            message: "New User successfully created",
            accessToken:JWT.sign({id:newUser.rows[0].id, username:newUser.rows[0].username},process.env.JWT_SECRET,{expiresIn:'20m'}),
            refreshToken: JWT.sign({id:newUser.rows[0].id, username:newUser.rows[0].username},process.env.JWT_SECRET,{expiresIn:'1d'}),
        }
    }

    async login(body, next){

        const { username, password } = body

        const existUser  = await pool.query("select * from users where username = $1", [username])

        if(!existUser.rowCount){
            throw new NotFoundError(404, "username or password is incorrect")
        }

        if(!(await ComparePassword(password, existUser.rows[0].password))){
            throw new NotFoundError(404, "username or password is incorrect")
        }

        return {
            status:200,
            message: "User successfully login",
            accessToken:JWT.sign({id:existUser.rows[0].id, username:existUser.rows[0].username},process.env.JWT_SECRET,{expiresIn:'20m'}),
            refreshToken: JWT.sign({id:existUser.rows[0].id, username:existUser.rows[0].username},process.env.JWT_SECRET,{expiresIn:'1d'}),
        }


    }

    async getAllUsers(){
        const users = await pool.query("select id, username, avatar from users")

        return users.rows

    }
}

export default new UserService