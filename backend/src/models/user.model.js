import mongoose, { Schema } from "mongoose"


const userSchema = new mongoose.Schema(
    {
        username:{
            type: String,
            required: true,
            trim:true,
        },

        email:{
            type:String,
            required: true,
            trim: true,
            unique: true,
            lowercase:true,
        },

        password:{
            type: String,
            required: true,
            minlength: 8
        },

        refreshToken:{
            type: String,
            default: null
        }
    },
    {
        timestamps: true
    }
)

const User  =mongoose.model("User", userSchema);

export default User;