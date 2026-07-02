"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssignmentRoutes = void 0;
const express_1 = __importDefault(require("express"));
const assignment_controller_1 = require("./assignment.controller");
const router = express_1.default.Router();
router.post('/create-assignment', assignment_controller_1.AssignmentController.createAssignment);
router.patch('/update-assignment/:id', assignment_controller_1.AssignmentController.updateAssignment);
router.delete('/delete-assignment/:id', assignment_controller_1.AssignmentController.deleteAssignment);
router.get('/:id', assignment_controller_1.AssignmentController.getSingleAssignment);
router.get('/', assignment_controller_1.AssignmentController.getAllAssignments);
router.get('/student/:studentId', assignment_controller_1.AssignmentController.getAssignmentByStudentId);
exports.AssignmentRoutes = router;
