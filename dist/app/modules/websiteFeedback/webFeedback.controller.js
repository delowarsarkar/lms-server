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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebFeedbackController = void 0;
const http_status_1 = __importDefault(require("http-status"));
const pagination_1 = require("../../../constants/pagination");
const catchAsync_1 = __importDefault(require("../../../shared/catchAsync"));
const pick_1 = __importDefault(require("../../../shared/pick"));
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const webFeedback_service_1 = require("./webFeedback.service");
const addWebFeedback = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const result = yield webFeedback_service_1.WebFeedbackService.addWebFeedback(data);
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Feedback added successfully!',
        data: result,
    });
}));
const getFeedbackByStudentId = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const paginationOptions = (0, pick_1.default)(req.query, pagination_1.paginationFields);
    const studentId = req.params.studentId;
    const result = yield webFeedback_service_1.WebFeedbackService.getFeedbackByStudentId(paginationOptions, studentId);
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Feedback by studentId retrieved successfully !',
        meta: result.meta,
        data: result.data,
    });
}));
const updateWebFeedback = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const feedbackId = req.params.feedbackId;
    const updatedData = req.body;
    const result = yield webFeedback_service_1.WebFeedbackService.updateWebFeedback(feedbackId, updatedData);
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Feedback updated successfully !',
        data: result,
    });
}));
const deleteWebFeedback = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const feedbackId = req.params.feedbackId;
    const result = yield webFeedback_service_1.WebFeedbackService.deleteWebFeedback(feedbackId);
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Feedback deleted successfully !',
        data: result,
    });
}));
const getAllWebFeedback = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield webFeedback_service_1.WebFeedbackService.getAllWebFeedback();
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Feedbacks fetched successfully !',
        data: result,
    });
}));
exports.WebFeedbackController = {
    addWebFeedback,
    getFeedbackByStudentId,
    updateWebFeedback,
    deleteWebFeedback,
    getAllWebFeedback,
};
