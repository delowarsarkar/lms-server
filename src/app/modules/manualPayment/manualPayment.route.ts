import express from 'express';
// import multer from 'multer';
import { ManualPaymentController } from './manualPayment.controller';

const router = express.Router();

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, './uploads/payment');
//   },
//   filename: function (req, file, cb) {
//     cb(null, `${Date.now()}-${file.originalname}`);
//   },
// });
// const upload = multer({ storage: storage });

router.post('/add-payment', ManualPaymentController.addManualPayment);

router.patch(
  '/payment-success/:orderId',
  ManualPaymentController.paymentSuccess
);

router.get('/', ManualPaymentController.getPayments);

router.get('/:paymentId', ManualPaymentController.getPaymentById);

export const ManualPaymentRoute = router;
