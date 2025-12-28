import { User } from "../models/userTable/User.js";

export const addUser = async (req, res) =>{

    try{
    const { name, email } = req.body;
    const newUser = await User.create({
        name,
        email,
    })
    return res.status(200).json({
        status: true,
        message: "User added successfully",
    })
    }
    catch(error){
        return res.status(500).json({
            status: false,
            message: error.message,
        })
    }

}

export const getUser = async (req,res) =>{
    try{
        const user = await User.find({})
        return res.status(200).json(user)
    }
    catch(error){
        return res.status(500).json({
            status:false,
            message:error.message,
        })
    }
}

export const updateUser = async (req,res) =>{
    try{

      const { id } = req.params;
      const {name, email} = req.body;
      const updatUser = await User.findByIdAndUpdate(id,{
        name,
        email,
      }, {new:true})
      return res.status(200).json({
        status:true,
        message:"User updated successfully",
        Data: updatUser,
      })
    }
    catch(error){
        return res.status(500).json({
            staus:false,
            message:error.message,
        })
    }
}
export const getUserById = async (req,res) =>{
 
    try{
        const { id } = req.params;
        const user = await User.findById(id);
        return res.status(200).json(user)
    }
    catch(error){
        return res.status(500).json({
            status:false,
            message:error.message,
        })
    }
}
export const deleteUser = async (req,res) =>{
    try{
        const { id } = req.params;
        await User.findByIdAndDelete(id);
        return res.status(200).json({
            status:true,
            message:"User deleted successfully",
        })
    }
    catch(error){
        return res.status(500).json({
            status:false,
            message:error.message,
        })
    }
}