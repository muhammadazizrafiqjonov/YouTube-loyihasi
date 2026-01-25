import Joi from "joi";

class Validations {

    registerScheme = Joi.object({
        username:Joi.string().alphanum().min(3).max(20).required(),
        password:Joi.string().pattern(new RegExp('^[a-zA-Z0-9]{6,255}')).required()
    })

    loginScheme = Joi.object({
        username:Joi.string().alphanum().min(3).max(20).required(),
        password:Joi.string().pattern(new RegExp('^[a-zA-Z0-9]{6,255}')).required()
    })

    fileScheme = Joi.object({
        title:Joi.string().min(3).max(20).required(),
        user_id:Joi.number().required()
    })
}

export default new Validations() 