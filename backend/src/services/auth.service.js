import * as userModel from "./../models/auth.model.js"

export const validarUserService = (user, password)=>{
    return userModel.validarUserModel(user, password)
}