import express from "express"
let userRout = express.Router()
import {signup , add , list , edit , deleteTask , login} from '../controler/usercontroler.js'
userRout.post('/signup' , signup )
userRout.post('/login',login)
userRout.post('/add',add)
userRout.get('/list',list)
userRout.put('/edit',edit)
userRout.post('/delete', deleteTask)

export default userRout