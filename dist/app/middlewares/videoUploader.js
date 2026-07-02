"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const storage = multer_1.default.diskStorage({
    destination: "public/videos/",
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname);
    }
});
const videouploader = (0, multer_1.default)({
    storage,
    fileFilter: (req, file, cb) => {
        const supportedVideo = /mp4|avi|mkv|mov/; // Supported video formats
        const extension = path_1.default.extname(file.originalname);
        if (supportedVideo.test(extension)) {
            cb(null, true);
        }
        else {
            cb(new Error("File must be a video (MP4, AVI, MKV, MOV)."));
        }
    },
    limits: {
        fileSize: 500 * 1024 * 1024 // Limiting file size to 500MB (adjust as needed)
    }
});
exports.default = videouploader;
