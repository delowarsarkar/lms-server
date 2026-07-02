"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HomeBanner = void 0;
const mongoose_1 = require("mongoose");
const homeBannerSchema = new mongoose_1.Schema({
    bannerTitle: {
        type: String,
        required: true,
    },
    bannerVideo: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
exports.HomeBanner = (0, mongoose_1.model)('HomeBanner', homeBannerSchema);
