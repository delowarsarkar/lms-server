"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CourseRoutes = void 0;
const express_1 = __importDefault(require("express"));
const validateRequest_1 = __importDefault(require("../../middlewares/validateRequest"));
const course_controller_1 = require("./course.controller");
const course_validation_1 = require("./course.validation");
const router = express_1.default.Router();
router.post('/add-course', (0, validateRequest_1.default)(course_validation_1.CourseValidation.addCourseSchema), course_controller_1.CourseController.addCourse);
router.patch('/:id', (0, validateRequest_1.default)(course_validation_1.CourseValidation.updateCourseSchema), course_controller_1.CourseController.updateCourse);
router.delete('/:id', course_controller_1.CourseController.deleteCourse);
router.get('/:id', course_controller_1.CourseController.getSingleCourse);
router.get('/', course_controller_1.CourseController.getAllCourse);
// -----------lesson--------
router.patch('/:id/add-lesson', (0, validateRequest_1.default)(course_validation_1.CourseValidation.addLessonSchema), course_controller_1.CourseController.addLesson);
router.delete('/:courseId/:lessonId', course_controller_1.CourseController.deleteLesson);
router.patch('/:userId/:courseId', course_controller_1.CourseController.courseCompleted);
exports.CourseRoutes = router;
