"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LiveClassPayment = void 0;
const mongoose_1 = require("mongoose");
const LiveClassOrderSchema = new mongoose_1.Schema({
    studentId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    liveClassId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'LiveCourse',
        required: true,
    },
    transectionId: {
        type: String,
        required: true,
    },
    sessionkey: {
        type: String,
    },
    paid: {
        type: Boolean,
        required: true,
    },
    amount: {
        type: Number,
        required: true,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
    },
});
exports.LiveClassPayment = (0, mongoose_1.model)('LiveClassPayment', LiveClassOrderSchema);
