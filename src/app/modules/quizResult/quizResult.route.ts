import exprss from 'express';
import validateRequest from '../../middlewares/validateRequest';
import { QuizResultController } from './quizResult.controller';
import { QuizResultValidation } from './quizResult.validation';

const router = exprss.Router();

router.post(
  '/addQuizResult',
  validateRequest(QuizResultValidation.quizResultSchema),
  QuizResultController.addQuizResult
);

router.get(
  '/:courseId/:studentId',
  QuizResultController.getResultByStudentIdAndCourseID
);

router.get('/:courseId', QuizResultController.getResultsByCourseId);

router.patch(
  '/:id',
  validateRequest(QuizResultValidation.updateQuizResultSchema),
  QuizResultController.updateQuizResult
);

router.delete('/:id', QuizResultController.deleteQuizResult);

export const QuizResultRoutes = router;
