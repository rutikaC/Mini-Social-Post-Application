import multer from "multer";

// use disk storage
const storage = multer.diskStorage({

    // store images in uploads folder
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    // unique filename
    filename: (req, file, cb) => {
        const fileName = Date.now() + "-" + file.originalname;
        cb(null, fileName);
    }
});

// multer
const upload = multer({

    // storage
    storage: storage,

    // 5 MB limit
    limits: {
        fileSize: 5 * 1024 * 1024
    },

    // check images
    fileFilter: (req, file, cb) => {

        if (file.mimetype.startsWith("image/")) {

            
            cb(null, true);

        } else {

            // reject if not image
            cb(new Error("Only image files are allowed"));
        }
    }
});


export default upload;