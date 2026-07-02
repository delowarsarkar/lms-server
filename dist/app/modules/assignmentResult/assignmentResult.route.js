"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssignmentResultRoutes = void 0;
const express_1 = __importDefault(require("express"));
const validateRequest_1 = __importDefault(require("../../middlewares/validateRequest"));
const assignmentResult_controller_1 = require("./assignmentResult.controller");
const assignmentResult_validation_1 = require("./assignmentResult.validation");
const router = express_1.default.Router();
router.post('/addAssignmentResult', (0, validateRequest_1.default)(assignmentResult_validation_1.AssignmentResultValidation.assignmentResultSchema), assignmentResult_controller_1.AssignmentResultController.addAssignmentResult);
router.get('/:courseId/:studentId', assignmentResult_controller_1.AssignmentResultController.getResultByStudentIdAndCourseID);
router.get('/:courseId', assignmentResult_controller_1.AssignmentResultController.getResultsByCourseId);
router.patch('/:id', (0, validateRequest_1.default)(assignmentResult_validation_1.AssignmentResultValidation.updateAssignmentResultSchema), assignmentResult_controller_1.AssignmentResultController.updateAssignmentResult);
router.delete('/:id', assignmentResult_controller_1.AssignmentResultController.deleteAssignmentResult);
exports.AssignmentResultRoutes = router;
