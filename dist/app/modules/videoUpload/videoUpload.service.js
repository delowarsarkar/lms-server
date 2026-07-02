"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideoUploadService = void 0;
const videoUpload_model_1 = require("./videoUpload.model");
const addVideo = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield videoUpload_model_1.VideoUpload.create(payload);
    return result;
});
const getVideoById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield videoUpload_model_1.VideoUpload.find({ id });
    const total = yield videoUpload_model_1.VideoUpload.countDocuments();
    return {
        meta: {
            total,
        },
        data: result,
    };
});
const deleteVideo = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield videoUpload_model_1.VideoUpload.findByIdAndDelete({ _id: id });
    return result;
});
const getAllVideos = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield videoUpload_model_1.VideoUpload.find();
    return result;
});
exports.VideoUploadService = {
    addVideo,
    getVideoById,
    deleteVideo,
    getAllVideos
};
