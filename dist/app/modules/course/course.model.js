"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Course = void 0;
const mongoose_1 = require("mongoose");
const filesSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
    },
    vurl: {
        type: String,
        required: [true, 'Video URL is required'],
    },
});
const CourseSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: true,
        unique: true,
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
    },
    thumbnail: {
        type: String,
        required: true,
    },
    totalEnrolled: {
        type: Number,
        default: 0
    },
    totalLessons: {
        type: Number,
        required: true,
    },
    duration: {
        type: String,
        required: [true, 'Duration is required'],
    },
    introvdo: {
        type: String,
        required: [true, 'Introduction Video is required'],
    },
    level: {
        type: String,
        required: true,
        enum: {
            values: ['Beginner', 'Intermediate', 'Expert'],
            message: "{VALUE} isn't valid. please select 'Beginner', 'Intermediate', or 'Expert' ",
        },
    },
    badge: {
        type: String,
        required: true,
        enum: {
            values: ['Normal', 'Popular', 'Top'],
            message: "{VALUE} isn't valid. please select 'Normal', 'Popular', or 'Top' ",
        },
    },
    discountPrice: {
        type: Number,
        required: false,
        default: 0
    },
    language: {
        type: String,
        required: true,
        enum: {
            values: ['Bengali', 'English', 'Hindi'],
            message: "{VALUE} isn't valid. please select 'Bengali', 'English', or 'Hindi' ",
        },
    },
    accessibility: {
        type: String,
        required: [true, 'Accessibility is required'],
    },
    rating: {
        total_rating: {
            type: Number,
            required: false,
            default: 0
        },
        total_people: {
            type: Number,
            required: false,
            default: 0
        },
    },
    details: {
        description: {
            type: String,
            required: true,
        },
        certificate_details: {
            type: String,
            required: false,
        },
        for_whom: {
            type: String,
            required: false,
        },
    },
    type: {
        type: String,
        required: true,
    },
    instructor: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    files: [
        {
            title: {
                type: String,
                required: [true, 'Title is required'],
            },
            details: [filesSchema],
        },
    ],
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
exports.Course = (0, mongoose_1.model)('Course', CourseSchema);
