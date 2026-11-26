import fs from "fs"
import path from "path"

const __dirname = import.meta.dirname;

const dataPath = path.join(__dirname, "./../data/users.json");

export const validarUserModel = (user, password)=>{
    const usuarios = fs.readFileSync(dataPath, "utf-8");
    const data = JSON.parse(usuarios)

    const usuarioEncontrado = data.find((usuario)=>{
        return String(usuario.user) == user && String(usuario.password) == password
    })

    return usuarioEncontrado
    
}