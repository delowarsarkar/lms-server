"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuizResultRoutes = void 0;
const express_1 = __importDefault(require("express"));
const validateRequest_1 = __importDefault(require("../../middlewares/validateRequest"));
const quizResult_controller_1 = require("./quizResult.controller");
const quizResult_validation_1 = require("./quizResult.validation");
const router = express_1.default.Router();
router.post('/addQuizResult', (0, validateRequest_1.default)(quizResult_validation_1.QuizResultValidation.quizResultSchema), quizResult_controller_1.QuizResultController.addQuizResult);
router.get('/:courseId/:studentId', quizResult_controller_1.QuizResultController.getResultByStudentIdAndCourseID);
router.get('/:courseId', quizResult_controller_1.QuizResultController.getResultsByCourseId);
router.patch('/:id', (0, validateRequest_1.default)(quizResult_validation_1.QuizResultValidation.updateQuizResultSchema), quizResult_controller_1.QuizResultController.updateQuizResult);
router.delete('/:id', quizResult_controller_1.QuizResultController.deleteQuizResult);
exports.QuizResultRoutes = router;
