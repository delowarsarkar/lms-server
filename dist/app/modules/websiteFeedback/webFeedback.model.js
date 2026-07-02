"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebFeedback = void 0;
const mongoose_1 = require("mongoose");
const webFeedbackSchema = new mongoose_1.Schema({
    studentId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    rating: {
        type: Number,
        required: true,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
exports.WebFeedback = (0, mongoose_1.model)('WebFeedback', webFeedbackSchema);
