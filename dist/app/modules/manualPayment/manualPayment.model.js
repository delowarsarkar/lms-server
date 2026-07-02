"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManualPayment = void 0;
const mongoose_1 = require("mongoose");
const manualPaymentSchema = new mongoose_1.Schema({
    studentId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    courseId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
        ref: 'Course',
    },
    transectionId: {
        type: String,
        required: true,
    },
    paid: {
        type: Boolean,
        required: true,
        default: false,
    },
    amount: {
        type: Number,
        required: true,
    },
    paymentMethod: {
        type: String,
        required: true,
    },
    userNumber: {
        type: String,
        required: true,
    },
    merchentNumber: {
        type: String,
    },
    image: {
        type: String,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
exports.ManualPayment = (0, mongoose_1.model)('ManualPayment', manualPaymentSchema);
