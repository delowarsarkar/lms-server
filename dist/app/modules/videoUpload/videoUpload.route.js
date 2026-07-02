"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideoUploadRoutes = void 0;
const express_1 = __importDefault(require("express"));
const videoUploader_1 = __importDefault(require("../../middlewares/videoUploader"));
const videoUpload_controller_1 = require("./videoUpload.controller");
const router = express_1.default.Router();
router.post('/add-video', videoUploader_1.default.single("video"), 
// validateRequest(videoUploadValidation.addVideoSchema),
videoUpload_controller_1.VideoUploadController.addVideo);
router.get('/', videoUpload_controller_1.VideoUploadController.getAllVideos);
router.get('/:id', videoUpload_controller_1.VideoUploadController.getVideoById);
router.delete('/:id', videoUpload_controller_1.VideoUploadController.deleteVideo);
exports.VideoUploadRoutes = router;
