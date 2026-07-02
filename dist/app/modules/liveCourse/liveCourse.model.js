"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LiveCourse = void 0;
const mongoose_1 = require("mongoose");
const fileDetailsSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: true,
    },
    vurl: {
        type: String,
        required: true,
    },
});
const topicDetailsSchema = new mongoose_1.Schema({
    topic: {
        type: String,
        required: true,
    },
    details: [fileDetailsSchema],
});
const liveCourseSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: true,
    },
    batch: {
        type: String,
        required: true,
    },
    thumbnail: {
        type: String,
        required: true,
    },
    instructor: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    estimatedMonths: {
        type: String,
        required: true,
    },
    liveSupport: {
        type: String,
        required: true,
    },
    estimateLiveClass: {
        type: String,
        required: true,
    },
    hours: {
        type: String,
        required: true,
    },
    classDays: {
        type: String,
        required: true,
    },
    liveSupportTime: {
        type: String,
        required: true,
    },
    introVideoUrl: {
        type: String,
        required: true,
    },
    paymentConditions: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    discountPrice: {
        type: Number,
    },
    description: {
        type: String,
        required: true,
    },
    published: {
        type: Boolean,
        default: true,
    },
    whatWillYouLearn: {
        type: [String],
        required: true,
    },
    files: [topicDetailsSchema],
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
exports.LiveCourse = (0, mongoose_1.model)('LiveCourse', liveCourseSchema);
