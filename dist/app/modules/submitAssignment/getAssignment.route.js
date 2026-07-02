"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAssignmentRoute = void 0;
const express_1 = __importDefault(require("express"));
const validateRequest_1 = __importDefault(require("../../middlewares/validateRequest"));
const getAssignment_controller_1 = require("./getAssignment.controller");
const getAssignment_validation_1 = require("./getAssignment.validation");
const router = express_1.default.Router();
router.post('/submit-assignment', (0, validateRequest_1.default)(getAssignment_validation_1.GetAssignmentValidation.getAssignmentZodValidation), getAssignment_controller_1.GetAssignmentController.addGetAssignment);
router.get('/:courseId', 
// auth(ENUM_USER_ROLE.INSTRUCTOR, ENUM_USER_ROLE.SUPER_ADMIN),
getAssignment_controller_1.GetAssignmentController.getGetAssignmentByCourseId);
router.get('/student/:studentId', 
// auth(ENUM_USER_ROLE.STUDENT),
getAssignment_controller_1.GetAssignmentController.getGetAssignmentByStudentId);
router.delete('/:id', getAssignment_controller_1.GetAssignmentController.deleteGetAssignment);
router.patch('/:id', (0, validateRequest_1.default)(getAssignment_validation_1.GetAssignmentValidation.updateGetAssignmentZodValidation), getAssignment_controller_1.GetAssignmentController.updateGetAssignment);
exports.GetAssignmentRoute = router;
