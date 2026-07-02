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
exports.LiveClassPaymentController = void 0;
const catchAsync_1 = __importDefault(require("../../../shared/catchAsync"));
const liveClassPayment_service_1 = require("./liveClassPayment.service");
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const http_status_1 = __importDefault(require("http-status"));
const paymentOrder = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const order = req.body;
    yield liveClassPayment_service_1.LiveClassPaymentService.paymentOrder(order, res);
}));
const paymentSuccess = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { transectionId } = req.query;
    yield liveClassPayment_service_1.LiveClassPaymentService.paymentSuccess(transectionId, res);
}));
const paymentFail = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { transectionId } = req.query;
    yield liveClassPayment_service_1.LiveClassPaymentService.paymentFail(transectionId, res);
}));
const paymentCancel = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { transectionId } = req.query;
    yield liveClassPayment_service_1.LiveClassPaymentService.paymentCancel(transectionId, res);
}));
const getSingleOrder = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const transectionId = req.params.transectionId;
    const result = yield liveClassPayment_service_1.LiveClassPaymentService.getSingleOrder(transectionId);
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Order by transection id fetched successfully',
        data: result,
    });
}));
const getOrdersByStudentId = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const studentId = req.params.studentId;
    const result = yield liveClassPayment_service_1.LiveClassPaymentService.getOrdersByStudentId(studentId);
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Order by student id fetched successfully',
        data: result,
    });
}));
const getOrdersByCourseId = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const courseId = req.params.courseId;
    const result = yield liveClassPayment_service_1.LiveClassPaymentService.getOrdersByCourseId(courseId);
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Order by course id fetched successfully',
        data: result,
    });
}));
exports.LiveClassPaymentController = {
    paymentOrder,
    paymentSuccess,
    paymentFail,
    getSingleOrder,
    getOrdersByStudentId,
    getOrdersByCourseId,
    paymentCancel,
};
