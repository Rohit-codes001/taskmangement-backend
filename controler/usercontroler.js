import usermodel from "../models/usermodel.js"
import validator from "validator"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import taskmodel from "../models/taskmodel.js"

let gentoken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" })
}

let signup = async (req, res) => {

    try {

        let { name, email, password, repassword } = req.body

        let isuser = await usermodel.findOne({ email })

        if (isuser) {
            return res.json({ success: false, message: "user already exist" })
        }

        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "please enter a valid email" })
        }

        if (password.length < 8) {
            return res.json({ success: false, message: "Please Enter a strong password" })
        }

        if (password !== repassword) {
            return res.json({ success: false, message: "password must be equal" })
        }

        let hashpassword = await bcrypt.hash(password, 10)

        let newuser = new usermodel({
            name,
            email,
            password: hashpassword
        })

        let userinfo = await newuser.save()

        let token = gentoken(userinfo._id)

        res.json({ success: true, token })

    }

    catch (err) {
        console.log(err.message)
        res.json({ success: false, message: err.message })
    }

}

let login = async (req, res) => {

    try {
        let { email, password } = req.body
        let user = await usermodel.findOne({ email })
        if (!user) {
            return res.json({ success: false, message: "Invalid user" })
        }
        let verifypassword = await bcrypt.compare(password, user.password)
        if (!verifypassword) {
            return res.json({ success: false, message: "incorrect password" })
        }
        let token = gentoken(user._id)
        res.json({ success: true, token })





    } catch (err) {
        res.json({ success: false, message: err.message })
    }

}


let add = async (req, res) => {

    try {

        let { title, discription, status  } = req.body
        let newtask = new taskmodel({
            title,
            discription,
            status,
            userId : req.userId
        })
        await newtask.save()
        res.json({ success: true, message: "Task added" })

    } catch (err) {

        res.json({ success: false, message: err.message })
    }
}


let list = async (req, res) => {

    try {
        let userId = req.userId
        let page = (req.query.page) || 1
        let limit = (req.query.limit) || 8
        let startIndex = (page - 1) * limit
        
        
        let alltask = await taskmodel.find({userId}).skip(startIndex).limit(limit)
        res.json({ success: true, alltask })
    }
    catch (err) {

        res.json({ success: false, message: err.message })

    }
}
let edit = async (req, res) => {
  try {

    const { taskId, title, discription, status } = req.body;

    const updateTask = await taskmodel.findByIdAndUpdate(
      taskId,
      { title, discription, status },
      { new: true }
    );

    if (!updateTask) {
      return res.json({ success: false, message: "Task not found" });
    }

    res.json({
      success: true,
      message: "Task updated successfully",
      data: updateTask
    });

  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};


let deleteTask = async (req, res) => {


    try {
        let { taskId } = req.body
        
        await taskmodel.findByIdAndDelete(taskId)
        res.json({ success: true, messsage: "Task delted" })

    } catch (err) {

        res.json({ success: false, message: err.message })
    }
}

export { signup, add, list, edit, deleteTask, login }