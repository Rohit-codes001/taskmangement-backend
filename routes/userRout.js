import express from "express"
import verifyUser from "../middleware/verifyuser.js"
let userRout = express.Router()
import {signup , add , list , edit , deleteTask , login} from '../controler/usercontroler.js'
userRout.post('/signup' ,  signup )
userRout.post('/login',login)
userRout.post('/add', verifyUser , add)
userRout.get('/list', verifyUser, list)
userRout.put('/edit', verifyUser, edit)
userRout.post('/delete', verifyUser , deleteTask)

export default userRout