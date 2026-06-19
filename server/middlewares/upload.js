import multer from "multer";

// storage settings
const storage = multer.diskStorage({

  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }

});

// upload middleware
const upload = multer({
  storage
});

export default upload;