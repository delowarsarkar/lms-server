"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssignmentResultService = void 0;
const http_status_1 = __importDefault(require("http-status"));
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const assignmentResult_model_1 = require("./assignmentResult.model");
const addAssignmentResult = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield assignmentResult_model_1.AssignmenrResult.create(payload);
    return result;
});
const getResultByStudentIdAndCourseID = (studentId, courseId) => __awaiter(void 0, void 0, void 0, function* () {
    // console.log(courseId, studentId);
    const result = yield assignmentResult_model_1.AssignmenrResult.findOne({
        $and: [{ studentId: studentId }, { courseId: courseId }],
    })
        .populate('studentId')
        .populate('courseId');
    if (!result) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Result not found');
    }
    return result;
});
const getResultsByCourseId = (courseId) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield assignmentResult_model_1.AssignmenrResult.find({ courseId })
        .populate('studentId')
        .populate('courseId');
    return result;
});
const updateAssignmentResult = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield assignmentResult_model_1.AssignmenrResult.findByIdAndUpdate(id, payload, {
        new: true,
    })
        .populate('studentId')
        .populate('courseId')
        .populate('assignmentId');
    //   console.log(result);
    return result;
});
const deleteAssignmentResult = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield assignmentResult_model_1.AssignmenrResult.findByIdAndDelete(id);
    return result;
});
exports.AssignmentResultService = {
    getResultByStudentIdAndCourseID,
    getResultsByCourseId,
    addAssignmentResult,
    updateAssignmentResult,
    deleteAssignmentResult,
};
