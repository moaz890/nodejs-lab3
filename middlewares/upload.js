const multer = require("multer");
const CustomError = require("../utils/customError");

const storage = multer.memoryStorage();

const filterImage = (req, res, cb) => {
  if(file.mimetype.startsWith("image")){
    cb(null, true);
  }else{
    cb(CustomError("Please upload an image file, this type of files you upload is restricted"));
  }
}

module.exports = multer({
  storage: storage,
  fileFilter: filterImage,
  limits: 5 * 1024 * 1024
});