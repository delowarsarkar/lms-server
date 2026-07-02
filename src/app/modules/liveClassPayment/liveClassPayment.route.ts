import express from 'express';
import { LiveClassPaymentController } from './liveClassPayment.controller';

const router = express.Router();

router.post(
  '/payment-order',
  LiveClassPaymentController.paymentOrder
);

router.post(
  '/payment/success',
  LiveClassPaymentController.paymentSuccess
);

router.post(
  '/payment/fail',
  LiveClassPaymentController.paymentFail
);

router.post(
  '/payment/cancel',
  LiveClassPaymentController.paymentCancel
);

router.get(
  '/by-transaction-id/:transectionId',
  LiveClassPaymentController.getSingleOrder
);

router.get(
  '/by-student-id/:studentId',
  LiveClassPaymentController.getOrdersByStudentId
);

router.get(
  '/by-course-id/:courseId',
  LiveClassPaymentController.getOrdersByCourseId
);

export const LiveClassPaymentRoutes = router;
