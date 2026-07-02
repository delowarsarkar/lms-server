"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CourseReviewRoutes = void 0;
const express_1 = __importDefault(require("express"));
const validateRequest_1 = __importDefault(require("../../middlewares/validateRequest"));
const corseReview_validation_1 = require("./corseReview.validation");
const courseReview_controller_1 = require("./courseReview.controller");
const router = express_1.default.Router();
router.post('/add-review', (0, validateRequest_1.default)(corseReview_validation_1.CourseReviewValidation.addCourseReviewSchema), courseReview_controller_1.CourseReviewController.addCourseReview);
router.get('/:courseId', courseReview_controller_1.CourseReviewController.getAllCourseReview);
router.get('/student-reviews/:studentId', courseReview_controller_1.CourseReviewController.getReviewsByStudentId);
router.patch('/:reviewId', courseReview_controller_1.CourseReviewController.updateCourseReview);
router.delete('/:reviewId', courseReview_controller_1.CourseReviewController.deleteCourseReview);
router.get('/', courseReview_controller_1.CourseReviewController.getAllReviews);
exports.CourseReviewRoutes = router;
