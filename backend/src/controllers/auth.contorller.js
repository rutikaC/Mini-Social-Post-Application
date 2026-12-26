import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/generateTokens.js";
import hashToken from "../utils/hashToken.js";


const registerUser = async (req, res) => {
  try {
    // get data

    const { username, email, password } = req.body;

    // validate

    if (!username || !email || !password) {
      res.status(400)
      .json({
        success: false,
        messsage: "All feilds are rquired"
      })
    }
    // validate password

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must have at least 8 characters",
      });
    }

    // duplicate check

    const isExist = await User.findOne({ email });

    if (isExist) {
      return res.status(400).json({
        success: false,
        message: "Email alredy registered",
      });
    }

    // hash password

    const hashedPassword = await bcrypt.hash(password, 10);
    // create user

    const user = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User Not Registered",
      });
    }

    // get tokens

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

   const hashedToken = hashToken(refreshToken);

    user.refreshToken = hashedToken;
    await user.save();

    res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000
    });

    // return res
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      accessToken,
      user: {
        username,
        email,
      },
    });
  } catch (error) {
    console.log("User rgistration error:", error);
    return res.status(500).json({
      success: false,
      messsage: "Server Error",
    });
  }
};

const loginUser = async(req, res) => {
  try {
      // get data

      const {email, password} = req.body;

       // 2. Validate
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

      // find user

      const user = await User.findOne({email});

      // verify

      if(!user){
        return res.status(400)
        .json({
          success:false,
          message:"Invalid email or password"
        })
      }

      // password check

      const isPasswordCorrect  = await bcrypt.compare(password, user.password);

      // verify
      if(!isPasswordCorrect ){
        return res.status(400)
        .json({
          success: false,
          message:"Invalid email or passwrod"
        })
      }

      // get token

      const accessToken = generateAccessToken(user);
      const refreshToken = generateRefreshToken(user);

      // hashtoken

      const hashedToken = hashToken(refreshToken);

      user.refreshToken = hashedToken;
      await user.save(); 

      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        maxAge: 7* 24 * 60 * 60 * 1000
      })

      // res
      return res.status(200)
      .json({
        success: true,
        message: "User logged In",
        accessToken,
          user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
      })
  } catch (error) {
    console.log("Login user Error:", error);
    return res.status(500)
    .json({
      success: false,
      message:"Server Error"
    })
  }
}
export {registerUser, loginUser}