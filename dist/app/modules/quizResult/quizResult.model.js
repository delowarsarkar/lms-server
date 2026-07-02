"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuizResult = void 0;
const mongoose_1 = require("mongoose");
const quizSchema = new mongoose_1.Schema({
    studentId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    courseId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Course',
        required: true,
    },
    result: {
        type: Number,
        required: true,
    },
    totalQuiz: {
        type: Number,
        required: true,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
exports.QuizResult = (0, mongoose_1.model)('QuizResult', quizSchema);
