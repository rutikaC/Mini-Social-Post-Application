import jwt from "jsonwebtoken"

const auth = async(req , res, next) => {
    try {
        // get header
        const header = req.headers.authorization;

        // verify
        if(!header){
            return res.status(400)
            .json({
                success: false,
                message: "No header"
            })
        }

        // get access token

        const accessToken = header.split(" ")[1];

        // verify 
        if(!accessToken){
            return res.status(400)
            .json({
                success: false,
                message: "Invalid Token"
            })
        }

        // decode token

        const decoded = jwt.verify(
            accessToken,
            process.env.ACCESS_TOKEN_SECRET
        )

        req.user = decoded;

        next();
    } catch (error) {
    console.log("Auth middleware error", error);
    return res.status(401)
    .json({
        success:false,
        message: `Invalid access token`
    });
    }
}

export default auth;