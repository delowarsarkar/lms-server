"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebFeedbackService = void 0;
/* eslint-disable @typescript-eslint/no-non-null-assertion */
const paginationHelper_1 = require("../../../helpers/paginationHelper");
const webFeedback_model_1 = require("./webFeedback.model");
const addWebFeedback = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield webFeedback_model_1.WebFeedback.create(payload);
    return result;
});
const getFeedbackByStudentId = (paginationOptions, studentId) => __awaiter(void 0, void 0, void 0, function* () {
    const { limit, page, skip } = paginationHelper_1.paginationHelpers.calculatePagination(paginationOptions);
    const result = yield webFeedback_model_1.WebFeedback.find({ studentId })
        .populate('studentId')
        .skip(skip)
        .limit(limit);
    const total = yield webFeedback_model_1.WebFeedback.countDocuments();
    return {
        meta: {
            page,
            limit,
            total,
        },
        data: result,
    };
});
const updateWebFeedback = (feedbackId, updatedData) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield webFeedback_model_1.WebFeedback.findByIdAndUpdate({ _id: feedbackId }, updatedData, {
        new: true,
    });
    return result;
});
const deleteWebFeedback = (feedbackId) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield webFeedback_model_1.WebFeedback.findByIdAndDelete({ _id: feedbackId });
    return result;
});
const getAllWebFeedback = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield webFeedback_model_1.WebFeedback.find().populate('studentId');
    return result;
});
exports.WebFeedbackService = {
    addWebFeedback,
    getFeedbackByStudentId,
    updateWebFeedback,
    deleteWebFeedback,
    getAllWebFeedback
};
