import express from 'express';
import validateRequest from '../../middlewares/validateRequest';
import { GetAssignmentController } from './getAssignment.controller';
import { GetAssignmentValidation } from './getAssignment.validation';

const router = express.Router();

router.post(
  '/submit-assignment',
  validateRequest(GetAssignmentValidation.getAssignmentZodValidation),
  GetAssignmentController.addGetAssignment
);

router.get(
  '/:courseId',
  // auth(ENUM_USER_ROLE.INSTRUCTOR, ENUM_USER_ROLE.SUPER_ADMIN),
  GetAssignmentController.getGetAssignmentByCourseId
);

router.get(
  '/student/:studentId',
  // auth(ENUM_USER_ROLE.STUDENT),
  GetAssignmentController.getGetAssignmentByStudentId
);

router.delete(
  '/:id',
  GetAssignmentController.deleteGetAssignment
);

router.patch(
  '/:id',
  validateRequest(GetAssignmentValidation.updateGetAssignmentZodValidation),
  GetAssignmentController.updateGetAssignment
);

export const GetAssignmentRoute = router;
