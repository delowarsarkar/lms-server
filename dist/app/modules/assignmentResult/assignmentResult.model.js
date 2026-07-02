"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssignmenrResult = void 0;
const mongoose_1 = require("mongoose");
const assignmentResultSchema = new mongoose_1.Schema({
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
    assignmentId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Assignment',
        required: true,
    },
    result: {
        type: Number,
        required: true,
    },
    totalNumb: {
        type: Number,
        required: true,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
exports.AssignmenrResult = (0, mongoose_1.model)('AssignmenrResult', assignmentResultSchema);
