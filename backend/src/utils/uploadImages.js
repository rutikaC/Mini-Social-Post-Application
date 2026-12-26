import cloudinary from "../config/cloudinary.js";
import fs from "fs";

const uploadImages = async (localFilePath) => {
    // is file avalible
    if (!localFilePath) return null;

    try {
        // file path
        const result = await cloudinary.uploader.upload(localFilePath, {
            folder: "mini-social-posts"
        });

        // delete file
        fs.unlinkSync(localFilePath);

        return result.secure_url;

    } catch (error) {
        console.log("Image upload failed:", error);

        if (fs.existsSync(localFilePath)) {
            fs.unlinkSync(localFilePath);
        }

        throw error;
    }
};

export default uploadImages;