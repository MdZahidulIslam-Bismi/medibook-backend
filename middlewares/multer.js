import multer from 'multer'
import path from 'path'
import fs from 'fs'

// Absolute path to 'uploads' directory
const uploadDir = path.resolve('uploads')

// Ensure the folder exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir)
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir)
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname)
  }
})

const upload = multer({ storage })

export default upload
