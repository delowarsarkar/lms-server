import express from 'express';
import { WebFeedbackController } from './webFeedback.controller';
import validateRequest from '../../middlewares/validateRequest';
import { WebFeedbackValidation } from './webFeedback.validation';

const router = express.Router();

router.post(
  '/add-feedback',
  validateRequest(WebFeedbackValidation.addFeedbackSchema),
  WebFeedbackController.addWebFeedback
);

router.get(
  '/student-feedback/:studentId',
  WebFeedbackController.getFeedbackByStudentId
);

router.patch(
  '/:feedbackId',
  WebFeedbackController.updateWebFeedback
);

router.delete(
  '/:feedbackId',
  WebFeedbackController.deleteWebFeedback
);

router.get('/', WebFeedbackController.getAllWebFeedback);



export const WebFeedbackRoutes = router;