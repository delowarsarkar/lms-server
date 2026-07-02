"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAssignment = void 0;
const mongoose_1 = require("mongoose");
const getAssignmentSchema = new mongoose_1.Schema({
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
exports.GetAssignment = (0, mongoose_1.model)('GetAssignment', getAssignmentSchema);
