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
exports.QuizResultService = void 0;
const http_status_1 = __importDefault(require("http-status"));
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const quizResult_model_1 = require("./quizResult.model");
const addQuizResult = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield quizResult_model_1.QuizResult.create(payload);
    return result;
});
const getResultByStudentIdAndCourseID = (studentId, courseId) => __awaiter(void 0, void 0, void 0, function* () {
    // console.log(courseId, studentId);
    const result = yield quizResult_model_1.QuizResult.findOne({
        $and: [{ studentId: studentId }, { courseId: courseId }],
    });
    if (!result) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Result not found');
    }
    return result;
});
const getResultsByCourseId = (courseId) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield quizResult_model_1.QuizResult.find({ courseId });
    return result;
});
const updateQuizResult = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield quizResult_model_1.QuizResult.findByIdAndUpdate(id, payload, { new: true });
    //   console.log(result);
    return result;
});
const deleteQuizResult = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield quizResult_model_1.QuizResult.findByIdAndDelete(id);
    return result;
});
exports.QuizResultService = {
    addQuizResult,
    getResultByStudentIdAndCourseID,
    getResultsByCourseId,
    updateQuizResult,
    deleteQuizResult,
};
