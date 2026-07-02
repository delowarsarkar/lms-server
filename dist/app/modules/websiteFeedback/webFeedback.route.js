"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebFeedbackRoutes = void 0;
const express_1 = __importDefault(require("express"));
const webFeedback_controller_1 = require("./webFeedback.controller");
const validateRequest_1 = __importDefault(require("../../middlewares/validateRequest"));
const webFeedback_validation_1 = require("./webFeedback.validation");
const router = express_1.default.Router();
router.post('/add-feedback', (0, validateRequest_1.default)(webFeedback_validation_1.WebFeedbackValidation.addFeedbackSchema), webFeedback_controller_1.WebFeedbackController.addWebFeedback);
router.get('/student-feedback/:studentId', webFeedback_controller_1.WebFeedbackController.getFeedbackByStudentId);
router.patch('/:feedbackId', webFeedback_controller_1.WebFeedbackController.updateWebFeedback);
router.delete('/:feedbackId', webFeedback_controller_1.WebFeedbackController.deleteWebFeedback);
router.get('/', webFeedback_controller_1.WebFeedbackController.getAllWebFeedback);
exports.WebFeedbackRoutes = router;
