import { Request } from "express";
import multer, { Multer } from "multer";
import path from "path";

type MulterFile = {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  destination: string;
  filename: string;
  path: string;
  size: number;
}

const storage = multer.diskStorage({
  destination: "public/videos/", // Destination directory for storing uploaded videos
  filename: function (req: Request, file: MulterFile, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const videouploader: Multer = multer({
  storage,
  fileFilter: (req: Request, file: MulterFile, cb) => {
    const supportedVideo = /mp4|avi|mkv|mov/; // Supported video formats
    const extension = path.extname(file.originalname);
    if (supportedVideo.test(extension)) {
      cb(null, true);
    } else {
      cb(new Error("File must be a video (MP4, AVI, MKV, MOV)."));
    }
  },
  limits: {
    fileSize: 500 * 1024 * 1024 // Limiting file size to 500MB (adjust as needed)
  }
});

export default videouploader;
