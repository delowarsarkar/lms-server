import express from 'express';
import validateRequest from '../../middlewares/validateRequest';
import { QuizController } from './courseQuiz.controller';
import { QuizValidation } from './courseQuiz.validation';

const router = express.Router();

// add quiz
router.post(
  '/add-quiz',
  validateRequest(QuizValidation.quizzesSchema),
  QuizController.addQuiz
);

// update quiz
router.patch(
  '/:courseId/:quizId',
  // validateRequest(QuizValidation.updateQuizSchema),
  QuizController.updateQuiz
);

router.delete(
  '/:courseId/:quizId',
  QuizController.deleteQuiz
);

router.get('/:courseId', QuizController.getSingleQuiz);

router.get('/', QuizController.getAllQuiz);

export const QuizRoutes = router;
