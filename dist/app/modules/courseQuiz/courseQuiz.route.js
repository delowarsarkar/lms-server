"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuizRoutes = void 0;
const express_1 = __importDefault(require("express"));
const validateRequest_1 = __importDefault(require("../../middlewares/validateRequest"));
const courseQuiz_controller_1 = require("./courseQuiz.controller");
const courseQuiz_validation_1 = require("./courseQuiz.validation");
const router = express_1.default.Router();
// add quiz
router.post('/add-quiz', (0, validateRequest_1.default)(courseQuiz_validation_1.QuizValidation.quizzesSchema), courseQuiz_controller_1.QuizController.addQuiz);
// update quiz
router.patch('/:courseId/:quizId', 
// validateRequest(QuizValidation.updateQuizSchema),
courseQuiz_controller_1.QuizController.updateQuiz);
router.delete('/:courseId/:quizId', courseQuiz_controller_1.QuizController.deleteQuiz);
router.get('/:courseId', courseQuiz_controller_1.QuizController.getSingleQuiz);
router.get('/', courseQuiz_controller_1.QuizController.getAllQuiz);
exports.QuizRoutes = router;
