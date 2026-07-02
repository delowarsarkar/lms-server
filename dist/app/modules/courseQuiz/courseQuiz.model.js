"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Quizzes = void 0;
const mongoose_1 = require("mongoose");
const quizSchema = new mongoose_1.Schema({
    question: {
        type: String,
        required: true,
    },
    options: {
        option1: {
            type: String,
            required: true,
        },
        option2: {
            type: String,
            required: true,
        },
        option3: {
            type: String,
            required: true,
        },
        option4: {
            type: String,
            required: true,
        },
    },
    correctAns: {
        type: String,
        required: true,
    },
});
const QuizzesSchema = new mongoose_1.Schema({
    courseId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Course',
        required: true,
    },
    quizzes: [quizSchema],
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
exports.Quizzes = (0, mongoose_1.model)('Quizzes', QuizzesSchema);
