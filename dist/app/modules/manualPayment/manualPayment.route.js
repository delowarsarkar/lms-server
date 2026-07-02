"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManualPaymentRoute = void 0;
const express_1 = __importDefault(require("express"));
// import multer from 'multer';
const manualPayment_controller_1 = require("./manualPayment.controller");
const router = express_1.default.Router();
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, './uploads/payment');
//   },
//   filename: function (req, file, cb) {
//     cb(null, `${Date.now()}-${file.originalname}`);
//   },
// });
// const upload = multer({ storage: storage });
router.post('/add-payment', manualPayment_controller_1.ManualPaymentController.addManualPayment);
router.patch('/payment-success/:orderId', manualPayment_controller_1.ManualPaymentController.paymentSuccess);
router.get('/', manualPayment_controller_1.ManualPaymentController.getPayments);
router.get('/:paymentId', manualPayment_controller_1.ManualPaymentController.getPaymentById);
exports.ManualPaymentRoute = router;
