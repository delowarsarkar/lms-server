import express from 'express';
import { AssignmentController } from './assignment.controller';

const router = express.Router();

router.post(
  '/create-assignment',
  AssignmentController.createAssignment
);

router.patch(
  '/update-assignment/:id',
  AssignmentController.updateAssignment
);

router.delete(
  '/delete-assignment/:id',
  AssignmentController.deleteAssignment
);

router.get(
  '/:id',
  AssignmentController.getSingleAssignment
);

router.get(
  '/',
  AssignmentController.getAllAssignments
);

router.get(
  '/student/:studentId',
  AssignmentController.getAssignmentByStudentId
);

export const AssignmentRoutes = router;
