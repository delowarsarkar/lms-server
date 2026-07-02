import express from 'express';
import validateRequest from '../../middlewares/validateRequest';
import { CourseController } from './course.controller';
import { CourseValidation } from './course.validation';

const router = express.Router();

router.post(
  '/add-course',
  validateRequest(CourseValidation.addCourseSchema),
  CourseController.addCourse
);

router.patch(
  '/:id',
  validateRequest(CourseValidation.updateCourseSchema),
  CourseController.updateCourse
);

router.delete('/:id', CourseController.deleteCourse);

router.get('/:id', CourseController.getSingleCourse);

router.get('/', CourseController.getAllCourse);

// -----------lesson--------
router.patch(
  '/:id/add-lesson',
  validateRequest(CourseValidation.addLessonSchema),
  CourseController.addLesson
);

router.delete('/:courseId/:lessonId', CourseController.deleteLesson);

router.patch('/:userId/:courseId', CourseController.courseCompleted);

export const CourseRoutes = router;
