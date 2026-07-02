"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LiveClassPaymentRoutes = void 0;
const express_1 = __importDefault(require("express"));
const liveClassPayment_controller_1 = require("./liveClassPayment.controller");
const router = express_1.default.Router();
router.post('/payment-order', liveClassPayment_controller_1.LiveClassPaymentController.paymentOrder);
router.post('/payment/success', liveClassPayment_controller_1.LiveClassPaymentController.paymentSuccess);
router.post('/payment/fail', liveClassPayment_controller_1.LiveClassPaymentController.paymentFail);
router.post('/payment/cancel', liveClassPayment_controller_1.LiveClassPaymentController.paymentCancel);
router.get('/by-transaction-id/:transectionId', liveClassPayment_controller_1.LiveClassPaymentController.getSingleOrder);
router.get('/by-student-id/:studentId', liveClassPayment_controller_1.LiveClassPaymentController.getOrdersByStudentId);
router.get('/by-course-id/:courseId', liveClassPayment_controller_1.LiveClassPaymentController.getOrdersByCourseId);
exports.LiveClassPaymentRoutes = router;
