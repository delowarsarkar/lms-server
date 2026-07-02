"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideoUpload = void 0;
const mongoose_1 = require("mongoose");
const videoUploadSchema = new mongoose_1.Schema({
    video: {
        type: String,
        required: true,
    }
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
exports.VideoUpload = (0, mongoose_1.model)('videoupload', videoUploadSchema);
