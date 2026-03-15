import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import userRout from './routes/userRout.js'
import connectdb from './connectdb/connectdb.js'
const PORT = process.env.PORT || 4000
let app = express();
app.use(cors())
dotenv.config()
app.use(express.json())
app.use('/api/user' , userRout)

connectdb()
app.get('/' , (req , res)=>{
    res.send('api working')
})
app.listen(PORT ,()=>{
   console.log(`server running on port ${PORT}`)
})