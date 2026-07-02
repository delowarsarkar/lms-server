import exprss from 'express';
import validateRequest from '../../middlewares/validateRequest';
import { AssignmentResultController } from './assignmentResult.controller';
import { AssignmentResultValidation } from './assignmentResult.validation';

const router = exprss.Router();

router.post(
  '/addAssignmentResult',
  validateRequest(AssignmentResultValidation.assignmentResultSchema),
  AssignmentResultController.addAssignmentResult
);

router.get(
  '/:courseId/:studentId',
  AssignmentResultController.getResultByStudentIdAndCourseID
);

router.get(
  '/:courseId',
  AssignmentResultController.getResultsByCourseId
);

router.patch(
  '/:id',
  validateRequest(AssignmentResultValidation.updateAssignmentResultSchema),
  AssignmentResultController.updateAssignmentResult
);

router.delete(
  '/:id',
  AssignmentResultController.deleteAssignmentResult
);

export const AssignmentResultRoutes = router;
